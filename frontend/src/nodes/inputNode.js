// inputNode.js

import { BaseNode } from '../components/BaseNode';
import { useNodeData } from '../hooks/useNodeData';

export const InputNode = ({ id, data }) => {
  const [nodeData, updateField] = useNodeData(id, {
    inputName: data?.inputName || id.replace('customInput-', 'input_'),
    inputType: data?.inputType || 'Text',
  });

  const renderContent = () => (
    <>
      <label>
        Name:
        <input 
          type="text" 
          value={nodeData.inputName} 
          onChange={(e) => updateField('inputName', e.target.value)} 
        />
      </label>
      <label>
        Type:
        <select value={nodeData.inputType} onChange={(e) => updateField('inputType', e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </>
  );

  return (
    <BaseNode
      id={id}
      data={{
        title: 'Input',
        description: 'Data input node',
        outputHandles: [{ id: 'value', label: 'Value' }],
        renderContent,
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        },
      }}
    />
  );
}
