// llmNode.js

import { BaseNode } from '../components/BaseNode';

export const LLMNode = ({ id, data }) => {
  const renderContent = () => (
    <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.8)' }}>
      Large Language Model
    </div>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'LLM',
        description: 'Large Language Model',
        inputHandles: [
          { id: 'system', label: 'System', position: 33 },
          { id: 'prompt', label: 'Prompt', position: 67 },
        ],
        outputHandles: [{ id: 'response', label: 'Response' }],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        },
      }}
    />
  );
}
