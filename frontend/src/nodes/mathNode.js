// mathNode.js
// Math operation node using BaseNode abstraction

import { BaseNode } from '../components/BaseNode';
import { useNodeData } from '../hooks/useNodeData';

export const MathNode = ({ id, data }) => {
  const [nodeData, updateField] = useNodeData(id, {
    operation: data?.operation || 'add',
  });

  const renderContent = () => (
    <label>
      Operation:
      <select value={nodeData.operation} onChange={(e) => updateField('operation', e.target.value)}>
        <option value="add">Add (+)</option>
        <option value="subtract">Subtract (-)</option>
        <option value="multiply">Multiply (×)</option>
        <option value="divide">Divide (÷)</option>
        <option value="power">Power (^)</option>
        <option value="modulo">Modulo (%)</option>
      </select>
    </label>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'Math',
        description: 'Mathematical operations',
        inputHandles: [
          { id: 'a', label: 'A', position: 33 },
          { id: 'b', label: 'B', position: 67 },
        ],
        outputHandles: [{ id: 'result', label: 'Result' }],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        },
      }}
    />
  );
}
