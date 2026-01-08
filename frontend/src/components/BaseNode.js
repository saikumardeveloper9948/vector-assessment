// BaseNode.js
// Abstracted base component for all node types

import { Handle, Position } from 'reactflow';
import './BaseNode.css';

/**
 * BaseNode - A reusable node component that handles common node patterns
 * @param {string} id - Unique node identifier
 * @param {object} data - Node data and configuration
 * @param {string} data.title - Node title/header text
 * @param {string} data.description - Optional description text
 * @param {array} data.inputHandles - Array of input handle configs: [{id: string, label: string, position?: number}]
 * @param {array} data.outputHandles - Array of output handle configs: [{id: string, label: string, position?: number}]
 * @param {function} data.renderContent - Function that returns JSX for the node's custom content
 * @param {object} data.style - Optional custom style overrides
 */
export const BaseNode = ({ id, data }) => {
  const {
    title,
    description,
    inputHandles = [],
    outputHandles = [],
    renderContent,
    style = {},
  } = data;

  const containerStyle = {
    minWidth: style.minWidth || 200,
    minHeight: style.minHeight || 80,
    width: style.width || 'auto',
    height: style.height || 'auto',
    ...style,
  };

  return (
    <div className="base-node" style={containerStyle}>
      {/* Input Handles */}
      {inputHandles.map((handle, index) => {
        const positionPercent = handle.position !== undefined 
          ? handle.position 
          : inputHandles.length > 1 
            ? ((index + 1) * 100) / (inputHandles.length + 1)
            : 50;
        
        return (
          <Handle
            key={`input-${handle.id}`}
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id}`}
            style={{ top: `${positionPercent}%` }}
            className="node-handle"
          />
        );
      })}

      {/* Node Header */}
      <div className="node-header">
        <span className="node-title">{title || 'Node'}</span>
        {description && <span className="node-description">{description}</span>}
      </div>

      {/* Node Content */}
      <div className="node-content">
        {renderContent ? renderContent(id, data) : null}
      </div>

      {/* Output Handles */}
      {outputHandles.map((handle, index) => {
        const positionPercent = handle.position !== undefined 
          ? handle.position 
          : outputHandles.length > 1 
            ? ((index + 1) * 100) / (outputHandles.length + 1)
            : 50;
        
        return (
          <Handle
            key={`output-${handle.id}`}
            type="source"
            position={Position.Right}
            id={`${id}-${handle.id}`}
            style={{ top: `${positionPercent}%` }}
            className="node-handle"
          />
        );
      })}
    </div>
  );
};
