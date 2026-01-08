// outputNode.js

import { BaseNode } from '../components/BaseNode';
import { useNodeData } from '../hooks/useNodeData';

export const OutputNode = ({ id, data }) => {
  const [nodeData, updateField] = useNodeData(id, {
    outputName: data?.outputName || id.replace('customOutput-', 'output_'),
    outputType: data?.outputType || 'Text',
  });

  const renderContent = () => (
    <>
      <label>
        Name:
        <input 
          type="text" 
          value={nodeData.outputName} 
          onChange={(e) => updateField('outputName', e.target.value)} 
        />
      </label>
      <label>
        Type:
        <select value={nodeData.outputType} onChange={(e) => updateField('outputType', e.target.value)}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'Output',
        description: 'Data output node',
        inputHandles: [{ id: 'value', label: 'Value' }],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        },
      }}
    />
  );
}
