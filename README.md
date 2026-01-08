# VectorShift Assessment - Pipeline Builder Application

A full-stack application for building and validating Directed Acyclic Graph (DAG) pipelines using a visual drag-and-drop interface. This application allows users to create data processing pipelines by connecting various node types and validates them as DAGs.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Starting the Application](#starting-the-application)
- [Complete Workflow](#complete-workflow)
- [Backend API](#backend-api)
- [Frontend Components](#frontend-components)
- [Example Scenarios](#example-scenarios)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

This application provides a visual pipeline builder where users can:
- Drag and drop nodes from a palette onto a canvas
- Connect nodes to create workflows
- Configure node properties
- Submit pipelines for validation
- Receive analysis results (node count, edge count, DAG validation)

**Key Features:**
- 9 different node types (Input, LLM, Output, Text, Condition, Math, Merge, Filter, Transform)
- Visual graph editor with ReactFlow
- Real-time DAG validation using Kahn's algorithm
- RESTful API backend with FastAPI
- Modern React frontend with Zustand state management

---

## 🏗️ Architecture

### Technology Stack

**Backend:**
- **Framework:** FastAPI (Python)
- **Server:** Uvicorn (ASGI server)
- **CORS:** Enabled for frontend communication
- **Port:** 8000

**Frontend:**
- **Framework:** React 18.2.0
- **State Management:** Zustand
- **Graph Visualization:** ReactFlow 11.8.3
- **Build Tool:** Create React App
- **Port:** 3000

### Project Structure

```
vector-assessment/
├── backend/
│   ├── main.py              # FastAPI application and DAG validation logic
│   └── venv/                # Python virtual environment
├── frontend/
│   ├── src/
│   │   ├── App.js           # Main application component
│   │   ├── store.js         # Zustand state management
│   │   ├── ui.js            # ReactFlow canvas component
│   │   ├── toolbar.js       # Node palette component
│   │   ├── submit.js        # Pipeline submission component
│   │   ├── nodes/           # Individual node components
│   │   └── components/      # Shared components (BaseNode)
│   └── package.json         # Frontend dependencies
└── README.md                # This file
```

---

## 📦 Prerequisites

Before starting, ensure you have:
 in command prompt

1. **Python 3.8+** installed
   ```bash
   python --version
   ```

2. **Node.js 14+** and **npm** installed
   ```bash
   node --version
   npm --version
   ```

1. **Open a terminal/**

## 🚀 Installation

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment:**
   ```bash
   # Windows
   python -m venv venv

   venv\Scripts\activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

   You must see: (venv)

3. **Install dependencies:**
   ```bash
   pip install

4. **Start the FastAPI server:**
   ```bash
   uvicorn main:app --reload
   ```

   **Expected Output:**
   ```
   INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
   INFO:     Started reloader process [xxxxx] using WatchFiles
   INFO:     Started server process [xxxxx]
   INFO:     Waiting for application startup.
   INFO:     Application startup complete.
   ```

5. **Verify backend is running:**
   - Open browser: `http://localhost:8000/`
   - Should see: `{"Ping":"Pong"}`
   - API docs available at: `http://localhost:8000/docs`
   ```

### Frontend Setup
1. **Open a NEW terminal** (keep backend running)

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the React development server:**

         npm start



   **Expected Output:**
   ```
   Compiled successfully!

   You can now view frontend in the browser.

     Local:            http://localhost:3000
     On Your Network:  http://192.168.x.x:3000
   ```

4. **Browser should automatically open** to `http://localhost:3000`

---

## 🔄 Complete Workflow

### End-to-End Execution Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION STARTUP                      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  1. Start Backend (Port 8000)         │
        │     uvicorn main:app --reload         │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  2. Start Frontend (Port 3000)        │
        │     npm start                         │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  3. Browser Opens to localhost:3000   │
        │     - Node Palette Visible (Top)      │
        │     - Canvas Area (Center)            │
        │     - Submit Button (Bottom)          │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  4. USER INTERACTION                  │
        │     a) Drag node from palette         │
        │     b) Drop onto canvas               │
        │     c) Configure node properties      │
        │     d) Connect nodes with edges       │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  5. Click "Submit Pipeline" Button    │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  6. FRONTEND PROCESSING               │
        │     - Collect nodes and edges         │
        │     - Serialize to JSON               │
        │     - Create FormData                 │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  7. HTTP POST Request                 │
        │     POST http://localhost:8000/       │
        │         pipelines/parse               │
        │     Body: FormData with pipeline JSON │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  8. BACKEND PROCESSING                │
        │     - Parse JSON pipeline data        │
        │     - Extract nodes and edges         │
        │     - Count nodes and edges           │
        │     - Run DAG validation              │
        │       (Kahn's algorithm)              │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  9. BACKEND RESPONSE                  │
        │     {                                 │
        │       "num_nodes": X,                 │
        │       "num_edges": Y,                 │
        │       "is_dag": true/false            │
        │     }                                 │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  10. FRONTEND DISPLAY                 │
        │      - Show alert popup with results  │
        │      - Display analysis summary       │
        └───────────────────────────────────────┘
```

### Detailed Step-by-Step Workflow

#### Phase 1: Application Initialization

1. **Backend Initialization:**
   - FastAPI app instance created
   - CORS middleware configured (allows `http://localhost:3000`)
   - Two endpoints registered:
     - `GET /` - Health check
     - `POST /pipelines/parse` - Pipeline validation

2. **Frontend Initialization:**
   - React app mounts
   - Zustand store initializes (empty nodes/edges arrays)
   - ReactFlow canvas renders
   - Node palette renders with 9 draggable nodes
   - Submit button renders (disabled if no nodes)

#### Phase 2: Pipeline Construction

1. **Adding Nodes:**
   - User drags a node from the palette
   - `onDragStart` event fires, stores node type in dataTransfer
   - User drops node onto canvas
   - `onDrop` event fires:
     - Calculates drop position
     - Generates unique node ID (e.g., `input-1`, `text-2`)
     - Creates node object with position, type, and default data
     - Adds node to Zustand store
     - ReactFlow re-renders with new node

2. **Configuring Nodes:**
   - User clicks on a node
   - Node's configuration form appears
   - User modifies properties (e.g., text content, operation type)
   - Changes update node data in Zustand store
   - Node re-renders with new configuration

3. **Connecting Nodes:**
   - User hovers over output handle (right side) of source node
   - Clicks and drags to input handle (left side) of target node
   - `onConnect` callback fires:
     - Creates edge object with source/target IDs
     - Adds animated arrow edge
     - Updates Zustand store
     - ReactFlow renders connection

#### Phase 3: Pipeline Submission

1. **User Clicks Submit:**
   - `handleSubmit` function executes
   - Checks if nodes exist (button disabled if empty)
   - Retrieves current nodes and edges from Zustand store

2. **Data Preparation:**
   ```javascript
   const pipeline = {
     nodes: [...],  // Array of node objects
     edges: [...]   // Array of edge objects
   }
   const formData = new FormData();
   formData.append('pipeline', JSON.stringify(pipeline));
   ```

3. **HTTP Request:**
   ```javascript
   POST http://localhost:8000/pipelines/parse
   Content-Type: multipart/form-data
   Body: FormData with pipeline JSON
   ```

#### Phase 4: Backend Processing

1. **Request Reception:**
   - FastAPI receives POST request
   - Extracts `pipeline` from FormData
   - Parses JSON string

2. **Data Extraction:**
   ```python
   pipeline_data = json.loads(pipeline)
   nodes = pipeline_data.get('nodes', [])
   edges = pipeline_data.get('edges', [])
   ```

3. **Analysis:**
   - Count nodes: `num_nodes = len(nodes)`
   - Count edges: `num_edges = len(edges)`
   - Validate DAG: `is_dag_result = is_dag(nodes, edges)`

4. **DAG Validation Algorithm (Kahn's Algorithm):**
   ```
   a) Build adjacency list from edges
   b) Calculate in-degree for each node
   c) Find nodes with in-degree = 0 (entry points)
   d) Process nodes iteratively:
      - Remove processed node
      - Decrease in-degree of neighbors
      - Add new nodes with in-degree = 0 to queue
   e) If all nodes processed → DAG (no cycles)
      If some nodes remain → Cycle detected
   ```

5. **Response Formation:**
   ```python
   return {
       'num_nodes': num_nodes,
       'num_edges': num_edges,
       'is_dag': is_dag_result
   }
   ```

#### Phase 5: Result Display

1. **Frontend Receives Response:**
   - HTTP response parsed as JSON
   - Data extracted

2. **Alert Display:**
   ```javascript
   alert(
     `Pipeline Analysis Results:\n\n` +
     `Number of Nodes: ${data.num_nodes}\n` +
     `Number of Edges: ${data.num_edges}\n` +
     `Is DAG: ${data.is_dag ? 'Yes ✓' : 'No ✗'}`
   );
   ```

3. **User Reviews Results:**
   - Sees node/edge counts
   - Knows if pipeline is valid DAG
   - Can modify pipeline and resubmit

---

## 🔌 Backend API

### Endpoints

#### 1. Health Check
```
GET /
```
**Response:**
```json
{
  "Ping": "Pong"
}
```

#### 2. Parse Pipeline
```
POST /pipelines/parse
Content-Type: multipart/form-data
```
**Request Body:**
```
pipeline: (string) JSON string containing nodes and edges
```

**Example Request:**
```json
{
  "nodes": [
    {
      "id": "input-1",
      "type": "customInput",
      "position": { "x": 100, "y": 100 },
      "data": { "inputName": "myInput", "inputType": "Text" }
    },
    {
      "id": "output-1",
      "type": "customOutput",
      "position": { "x": 300, "y": 100 },
      "data": { "outputType": "Text" }
    }
  ],
  "edges": [
    {
      "source": "input-1",
      "target": "output-1",
      "sourceHandle": "value",
      "targetHandle": "input"
    }
  ]
}
```

**Success Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

**Error Response:**
```json
{
  "num_nodes": 0,
  "num_edges": 0,
  "is_dag": false,
  "error": "Invalid JSON format"
}
```

---

## 🎨 Frontend Components

### Main Components

1. **App.js** - Root component, renders:
   - PipelineToolbar (node palette)
   - PipelineUI (canvas)
   - SubmitButton

2. **store.js** - Zustand state management:
   - `nodes` - Array of node objects
   - `edges` - Array of edge objects
   - `getNodeID()` - Generates unique node IDs
   - `addNode()` - Adds node to canvas
   - `onNodesChange()` - Handles node updates
   - `onEdgesChange()` - Handles edge updates
   - `onConnect()` - Creates connections between nodes

3. **ui.js** - ReactFlow canvas:
   - Handles drag-and-drop
   - Manages node positioning
   - Renders connections
   - Provides zoom/pan controls

4. **toolbar.js** - Node palette:
   - Displays 9 draggable node types
   - Enables drag operations

5. **submit.js** - Submission handler:
   - Collects pipeline data
   - Sends POST request
   - Displays results

### Node Types

1. **Input** - Data input node (Text/File)
2. **LLM** - Large Language Model node
3. **Output** - Data output node (Text/Image)
4. **Text** - Text processing with variable support
5. **Condition** - Conditional logic node
6. **Math** - Mathematical operations
7. **Merge** - Data merging operations
8. **Filter** - Data filtering operations
9. **Transform** - Data transformation operations

---

## 📝 Example Scenarios

### Example 1: Simple Linear Pipeline

**Goal:** Create a simple Input → Output pipeline

**Steps:**
1. Drag "Input" node onto canvas
2. Drag "Output" node onto canvas
3. Connect Input's output handle to Output's input handle
4. Click "Submit Pipeline"

**Expected Result:**
```
Number of Nodes: 2
Number of Edges: 1
Is DAG: Yes ✓
```

### Example 2: Text Processing Pipeline

**Goal:** Create Input → Text → Output pipeline

**Steps:**
1. Drag "Input" node
2. Drag "Text" node
3. Drag "Output" node
4. Connect: Input → Text → Output
5. Configure Text node: Enter text like "Hello {{input}}"
6. Click "Submit Pipeline"

**Expected Result:**
```
Number of Nodes: 3
Number of Edges: 2
Is DAG: Yes ✓
```

### Example 3: Branching Pipeline

**Goal:** Create a pipeline with branches (still a DAG)

**Steps:**
1. Drag "Input" node
2. Drag two "Output" nodes
3. Connect Input to both Output nodes
4. Click "Submit Pipeline"

**Expected Result:**
```
Number of Nodes: 3
Number of Edges: 2
Is DAG: Yes ✓
```

### Example 4: Invalid Pipeline (Cycle)

**Goal:** Create a cycle (not a DAG)

**Steps:**
1. Drag "Input" node
2. Drag "Transform" node
3. Connect Input → Transform
4. Connect Transform → Input (creates cycle)
5. Click "Submit Pipeline"

**Expected Result:**
```
Number of Nodes: 2
Number of Edges: 2
Is DAG: No ✗
```

---

## 🔧 Troubleshooting

### Backend Issues

**Problem:** `uvicorn: command not found`
- **Solution:** Ensure virtual environment is activated and FastAPI/uvicorn are installed
  ```bash
  pip install fastapi uvicorn python-multipart
  ```

**Problem:** `Address already in use` (Port 8000)
- **Solution:** Kill process using port 8000 or change port:
  ```bash
  uvicorn main:app --reload --port 8001
  ```

**Problem:** CORS errors in browser console
- **Solution:** Verify CORS middleware is configured in `main.py` and backend is running

### Frontend Issues

**Problem:** `npm start` fails
- **Solution:** Ensure you're in frontend directory and dependencies are installed:
  ```bash
  cd frontend
  npm install
  npm start
  ```

**Problem:** Submit button is disabled
- **Solution:** Add at least one node to the canvas

**Problem:** Nodes not appearing on canvas
- **Solution:** Check browser console for errors, ensure ReactFlow is properly imported

**Problem:** Cannot connect nodes
- **Solution:** Ensure you're dragging from output handle (right) to input handle (left)

### Connection Issues

**Problem:** "Failed to parse pipeline" error
- **Solution:** 
  - Verify backend is running on port 8000
  - Check browser console for network errors
  - Ensure CORS is properly configured

**Problem:** No response from backend
- **Solution:**
  - Test backend directly: `http://localhost:8000/`
  - Check backend terminal for error messages
  - Verify frontend is making request to correct URL

---

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [ReactFlow Documentation](https://reactflow.dev/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [React Documentation](https://react.dev/)

---

## 🎯 Summary

This application provides a complete workflow for building and validating DAG pipelines:

1. **Start Backend** → FastAPI server on port 8000
2. **Start Frontend** → React app on port 3000
3. **Build Pipeline** → Drag nodes, configure, connect
4. **Submit Pipeline** → Send to backend for validation
5. **View Results** → Get node count, edge count, and DAG status

The backend performs real-time validation using Kahn's algorithm to detect cycles, ensuring pipelines are valid Directed Acyclic Graphs suitable for execution.
