import React from 'react';
import { Handle, Position } from 'reactflow';
import { Database } from 'lucide-react';

export default function CenterNode({ data }) {
  return (
    <div className="center-node">
      <div className="node-content center-content">
        <div className="icon-container">
          <Database size={24} color="#a855f7" />
        </div>
        <div className="title-container">
          <div className="node-title center-title">{data.label}</div>
          <div className="node-subtitle center-subtitle">Retrieve · Augment · Generate</div>
        </div>
      </div>
      {/* Hidden handles for all directions since edges connect to it */}
      <Handle type="source" position={Position.Top} id="top" style={{ opacity: 0 }} />
      <Handle type="source" position={Position.Right} id="right" style={{ opacity: 0 }} />
      <Handle type="source" position={Position.Bottom} id="bottom" style={{ opacity: 0 }} />
      <Handle type="source" position={Position.Left} id="left" style={{ opacity: 0 }} />
    </div>
  );
}
