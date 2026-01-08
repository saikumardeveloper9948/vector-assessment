from fastapi import FastAPI, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import json
import os
from datetime import datetime
from collections import defaultdict, deque
from typing import Dict, List

app = FastAPI()

# Storage for pipelines (in-memory)
pipelines_storage: Dict[str, dict] = {}

# File path for persistent storage
STORAGE_FILE = "pipelines_storage.json"

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def load_pipelines_from_file():
    """Load pipelines from JSON file if it exists"""
    global pipelines_storage
    if os.path.exists(STORAGE_FILE):
        try:
            with open(STORAGE_FILE, 'r') as f:
                pipelines_storage = json.load(f)
        except Exception as e:
            print(f"Error loading pipelines from file: {e}")
            pipelines_storage = {}

def save_pipelines_to_file():
    """Save pipelines to JSON file for persistence"""
    try:
        with open(STORAGE_FILE, 'w') as f:
            json.dump(pipelines_storage, f, indent=2)
    except Exception as e:
        print(f"Error saving pipelines to file: {e}")

# Load existing pipelines on startup
load_pipelines_from_file()

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def is_dag(nodes, edges):
    """
    Check if the graph formed by nodes and edges is a Directed Acyclic Graph (DAG).
    Uses topological sort (Kahn's algorithm) to detect cycles.
    """
    if not edges:
        return True  # Graph with no edges is a DAG
    
    # Build adjacency list and in-degree count
    node_ids = {node['id'] for node in nodes}
    adjacency_list = defaultdict(list)
    in_degree = defaultdict(int)
    
    # Initialize in-degree for all nodes
    for node in nodes:
        in_degree[node['id']] = 0
    
    # Build graph from edges
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        
        if source and target and source in node_ids and target in node_ids:
            adjacency_list[source].append(target)
            in_degree[target] = in_degree.get(target, 0) + 1
    
    # Kahn's algorithm: find nodes with no incoming edges
    queue = deque([node_id for node_id in node_ids if in_degree[node_id] == 0])
    processed_count = 0
    
    while queue:
        node = queue.popleft()
        processed_count += 1
        
        # Remove this node and decrease in-degree of neighbors
        for neighbor in adjacency_list[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    # If we processed all nodes, it's a DAG
    # If there are cycles, some nodes will have in-degree > 0
    return processed_count == len(node_ids)

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    try:
        # Parse the pipeline JSON string
        pipeline_data = json.loads(pipeline)
        nodes = pipeline_data.get('nodes', [])
        edges = pipeline_data.get('edges', [])
        
        # Calculate number of nodes and edges
        num_nodes = len(nodes)
        num_edges = len(edges)
        
        # Check if it's a DAG
        is_dag_result = is_dag(nodes, edges)
        
        # Generate unique pipeline ID using current date and time
        # Format: pipeline_YYYYMMDD_HHMMSS
        pipeline_id = f"pipeline_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        
        # Store the pipeline with metadata
        pipeline_record = {
            'id': pipeline_id,
            'nodes': nodes,
            'edges': edges,
            'num_nodes': num_nodes,
            'num_edges': num_edges,
            'is_dag': is_dag_result,
            'created_at': datetime.now().isoformat(),
            'pipeline_data': pipeline_data
        }
        
        # Save to in-memory storage
        pipelines_storage[pipeline_id] = pipeline_record
        
        # Persist to file
        save_pipelines_to_file()
        
        # Console log: How many pipelines are stored
        total_pipelines = len(pipelines_storage)
        print(f"[INFO] Pipeline saved with ID: {pipeline_id}")
        print(f"[INFO] Total pipelines stored: {total_pipelines}")
        
        return {
            'num_nodes': num_nodes,
            'num_edges': num_edges,
            'is_dag': is_dag_result,
            'pipeline_id': pipeline_id,
            'total_pipelines': total_pipelines,
            'message': 'Pipeline saved successfully'
        }
    except json.JSONDecodeError:
        return {
            'num_nodes': 0,
            'num_edges': 0,
            'is_dag': False,
            'error': 'Invalid JSON format'
        }
    except Exception as e:
        return {
            'num_nodes': 0,
            'num_edges': 0,
            'is_dag': False,
            'error': str(e)
        }

@app.get('/pipelines')
def get_all_pipelines():
    """Get all stored pipelines"""
    pipelines_list = []
    for pipeline_id, pipeline_data in pipelines_storage.items():
        pipelines_list.append({
            'id': pipeline_id,
            'num_nodes': pipeline_data.get('num_nodes', 0),
            'num_edges': pipeline_data.get('num_edges', 0),
            'is_dag': pipeline_data.get('is_dag', False),
            'created_at': pipeline_data.get('created_at', '')
        })
    
    # Sort by creation date (newest first)
    pipelines_list.sort(key=lambda x: x.get('created_at', ''), reverse=True)
    
    return {
        'total': len(pipelines_list),
        'pipelines': pipelines_list
    }

@app.get('/pipelines/{pipeline_id}')
def get_pipeline(pipeline_id: str):
    """Get a specific pipeline by ID"""
    if pipeline_id not in pipelines_storage:
        raise HTTPException(status_code=404, detail=f'Pipeline with ID {pipeline_id} not found')
    
    return pipelines_storage[pipeline_id]

@app.delete('/pipelines/{pipeline_id}')
def delete_pipeline(pipeline_id: str):
    """Delete a specific pipeline by ID"""
    if pipeline_id not in pipelines_storage:
        raise HTTPException(status_code=404, detail=f'Pipeline with ID {pipeline_id} not found')
    
    del pipelines_storage[pipeline_id]
    save_pipelines_to_file()
    
    return {
        'message': f'Pipeline {pipeline_id} deleted successfully'
    }
