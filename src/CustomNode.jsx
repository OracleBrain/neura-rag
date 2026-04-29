import React from 'react';
import { Handle, Position } from 'reactflow';

export default function CustomNode({ data }) {
  const { title, subtitle, color, icon: Icon } = data;
  
  return (
    <div 
      className="custom-node"
      style={{ 
        borderColor: color,
        backgroundColor: `${color}20`, // 20% opacity for background
        boxShadow: `0 0 15px ${color}40`,
      }}
    >
      <Handle type="target" position={Position.Left} style={{ background: color, border: 'none' }} />
      <div className="node-content">
        <div className="node-header">
          <div className="icon-container" style={{ color: color }}>
            {Icon && <Icon size={16} />}
          </div>
          <div className="title-container">
            <div className="node-title">{title}</div>
            <div className="node-subtitle">{subtitle}</div>
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Right} style={{ background: color, border: 'none' }} />
    </div>
  );
}
