// conditionNode.js
// Condition/If-Else node using BaseNode abstraction

import { BaseNode } from '../components/BaseNode';
import { useNodeData } from '../hooks/useNodeData';

export const ConditionNode = ({ id, data }) => {
  const [nodeData, updateField] = useNodeData(id, {
    condition: data?.condition || 'value > 10',
  });

  const renderContent = () => (
    <label>
      Condition:
      <input 
        type="text" 
        value={nodeData.condition} 
        onChange={(e) => updateField('condition', e.target.value)} 
        placeholder="e.g., value > 10"
      />
    </label>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'Condition',
        description: 'If-Else logic node',
        inputHandles: [
          { id: 'value', label: 'Value', position: 33 },
          { id: 'trueValue', label: 'True', position: 67 },
        ],
        outputHandles: [
          { id: 'true', label: 'True', position: 33 },
          { id: 'false', label: 'False', position: 67 },
        ],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
        },
      }}
    />
  );
}
