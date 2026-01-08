// mergeNode.js
// Merge/Combine node using BaseNode abstraction

import { BaseNode } from '../components/BaseNode';
import { useNodeData } from '../hooks/useNodeData';

export const MergeNode = ({ id, data }) => {
  const [nodeData, updateField] = useNodeData(id, {
    mergeType: data?.mergeType || 'concat',
    separator: data?.separator || ', ',
  });

  const renderContent = () => (
    <>
      <label>
        Merge Type:
        <select value={nodeData.mergeType} onChange={(e) => updateField('mergeType', e.target.value)}>
          <option value="concat">Concatenate</option>
          <option value="join">Join</option>
          <option value="zip">Zip</option>
          <option value="merge">Merge Objects</option>
        </select>
      </label>
      {nodeData.mergeType === 'join' && (
        <label>
          Separator:
          <input 
            type="text" 
            value={nodeData.separator} 
            onChange={(e) => updateField('separator', e.target.value)} 
            placeholder=", "
          />
        </label>
      )}
    </>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'Merge',
        description: 'Combine multiple inputs',
        inputHandles: [
          { id: 'input1', label: 'Input 1', position: 25 },
          { id: 'input2', label: 'Input 2', position: 50 },
          { id: 'input3', label: 'Input 3', position: 75 },
        ],
        outputHandles: [{ id: 'merged', label: 'Merged' }],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        },
      }}
    />
  );
}
