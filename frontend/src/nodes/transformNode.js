// transformNode.js
// Transform node using BaseNode abstraction

import { BaseNode } from '../components/BaseNode';
import { useNodeData } from '../hooks/useNodeData';

export const TransformNode = ({ id, data }) => {
  const [nodeData, updateField] = useNodeData(id, {
    transformType: data?.transformType || 'uppercase',
  });

  const renderContent = () => (
    <label>
      Transform Type:
      <select value={nodeData.transformType} onChange={(e) => updateField('transformType', e.target.value)}>
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
        <option value="capitalize">Capitalize</option>
        <option value="trim">Trim</option>
        <option value="reverse">Reverse</option>
        <option value="json">Parse JSON</option>
        <option value="stringify">Stringify JSON</option>
      </select>
    </label>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'Transform',
        description: 'Transform data',
        inputHandles: [{ id: 'input', label: 'Input' }],
        outputHandles: [{ id: 'output', label: 'Output' }],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #c471ed 0%, #f64f59 100%)',
        },
      }}
    />
  );
}
