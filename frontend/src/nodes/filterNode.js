// filterNode.js
// Filter node using BaseNode abstraction

import { BaseNode } from '../components/BaseNode';
import { useNodeData } from '../hooks/useNodeData';

export const FilterNode = ({ id, data }) => {
  const [nodeData, updateField] = useNodeData(id, {
    filterType: data?.filterType || 'contains',
    filterValue: data?.filterValue || '',
  });

  const renderContent = () => (
    <>
      <label>
        Filter Type:
        <select value={nodeData.filterType} onChange={(e) => updateField('filterType', e.target.value)}>
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
          <option value="endsWith">Ends With</option>
          <option value="regex">Regex Match</option>
        </select>
      </label>
      <label>
        Filter Value:
        <input 
          type="text" 
          value={nodeData.filterValue} 
          onChange={(e) => updateField('filterValue', e.target.value)} 
          placeholder="Enter filter value"
        />
      </label>
    </>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'Filter',
        description: 'Filter data based on criteria',
        inputHandles: [{ id: 'data', label: 'Data' }],
        outputHandles: [
          { id: 'matched', label: 'Matched', position: 33 },
          { id: 'unmatched', label: 'Unmatched', position: 67 },
        ],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        },
      }}
    />
  );
}
