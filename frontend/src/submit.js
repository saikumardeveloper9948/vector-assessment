// submit.js

import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import './submit.css';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append('pipeline', JSON.stringify({ nodes, edges }));

      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to parse pipeline');
      }

      const data = await response.json();
      
      // Console log pipeline information
      console.log('Pipeline submitted successfully!');
      console.log('Pipeline ID:', data.pipeline_id);
      console.log('Total pipelines stored:', data.total_pipelines || 'N/A');
      
      // Fetch all pipelines and log IDs in order (latest first)
      try {
        const pipelinesResponse = await fetch('http://localhost:8000/pipelines');
        if (pipelinesResponse.ok) {
          const pipelinesData = await pipelinesResponse.json();
          const pipelineIds = pipelinesData.pipelines.map(p => p.id);
          console.log('All Pipeline IDs (latest first):', pipelineIds);
        }
      } catch (err) {
        console.error('Error fetching pipelines:', err);
      }
      
      // Show alert with results including pipeline ID
      const pipelineIdMessage = data.pipeline_id 
        ? `Pipeline ID: ${data.pipeline_id}\n` 
        : '';
      
      const totalPipelinesMessage = data.total_pipelines !== undefined
        ? `Total Pipelines Stored: ${data.total_pipelines}\n`
        : '';
      
      alert(
        `Pipeline Analysis Results:\n\n` +
        `${pipelineIdMessage}` +
        `${totalPipelinesMessage}` +
        `Number of Nodes: ${data.num_nodes}\n` +
        `Number of Edges: ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag ? 'Yes ✓' : 'No ✗'}\n` +
        (data.message ? `\n${data.message}` : '')
      );
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert(`Error submitting pipeline: ${error.message}`);
    }
  };

  return (
    <div className="submit-container">
      <button 
        type="button" 
        className="submit-button"
        onClick={handleSubmit}
        disabled={nodes.length === 0}
      >
        Submit Pipeline
      </button>
    </div>
  );
}
