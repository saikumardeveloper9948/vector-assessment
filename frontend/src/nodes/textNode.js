// textNode.js
// Enhanced Text node with dynamic sizing and variable parsing (Part 3)

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { useNodeData } from '../hooks/useNodeData';
import '../components/BaseNode.css';

// Helper function to extract variables from text (e.g., {{variableName}})
const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const variables = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    const varName = match[1].trim();
    if (varName && !variables.includes(varName)) {
      variables.push(varName);
    }
  }
  return variables;
};

export const TextNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const [nodeData, updateField] = useNodeData(id, {
    text: data?.text || '{{input}}',
  });

  // Calculate dynamic dimensions based on text content
  const [dimensions, setDimensions] = useState({ width: 200, height: 100 });
  const variables = extractVariables(nodeData.text || '');

  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      // Reset height to calculate scroll height
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      const textLength = textarea.value.length;
      
      // Calculate width (minimum 200px, grows with content)
      const minWidth = 200;
      const charWidth = 8; // Approximate character width
      const padding = 40;
      const calculatedWidth = Math.max(minWidth, Math.min(textLength * charWidth + padding, 400));
      
      // Calculate height (minimum 60px, grows with content)
      const minHeight = 60;
      const calculatedHeight = Math.max(minHeight, Math.min(scrollHeight + 20, 300));
      
      setDimensions({
        width: calculatedWidth,
        height: calculatedHeight,
      });
      
      textarea.style.height = `${scrollHeight}px`;
    }
  }, [nodeData.text]);

  const renderContent = () => (
    <label>
      Text:
      <textarea
        ref={textareaRef}
        value={nodeData.text}
        onChange={(e) => updateField('text', e.target.value)}
        style={{
          width: '100%',
          minHeight: '40px',
          resize: 'vertical',
          fontFamily: 'inherit',
        }}
        rows={3}
      />
      {variables.length > 0 && (
        <div style={{ fontSize: '10px', marginTop: '4px', color: 'rgba(255, 255, 255, 0.7)' }}>
          Variables: {variables.join(', ')}
        </div>
      )}
    </label>
  );

  return (
    <>
      {/* Dynamic input handles for variables */}
      {variables.map((varName, index) => (
        <Handle
          key={`input-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            top: `${variables.length > 1 ? ((index + 1) * 100) / (variables.length + 1) : 50}%`,
          }}
          className="node-handle"
        />
      ))}
      
      <div
        className="base-node"
        style={{
          background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          minWidth: dimensions.width,
          minHeight: dimensions.height,
          width: dimensions.width,
          height: 'auto',
        }}
      >
        <div className="node-header">
          <span className="node-title">Text</span>
          <span className="node-description">Text template with variables</span>
        </div>
        <div className="node-content">
          {renderContent()}
        </div>
        <Handle
          type="source"
          position={Position.Right}
          id={`${id}-output`}
          className="node-handle"
        />
      </div>
    </>
  );
}
