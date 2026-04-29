import React, { useState, useCallback } from 'react';
import ReactFlow, { Background, Controls, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import CustomNode from './CustomNode';
import CenterNode from './CenterNode';
import { ragData } from './data';

const nodeTypes = {
  custom: CustomNode,
  center: CenterNode,
};

const initialNodes = [
  { id: 'center', type: 'center', position: { x: 400, y: 300 }, data: { label: 'RAG Engine' } },
  { id: 'space', type: 'custom', position: { x: 300, y: 100 }, data: ragData.find(d => d.id === 'space') },
  { id: 'doctor', type: 'custom', position: { x: 500, y: 100 }, data: ragData.find(d => d.id === 'doctor') },
  { id: 'legal', type: 'custom', position: { x: 700, y: 200 }, data: ragData.find(d => d.id === 'legal') },
  { id: 'city', type: 'custom', position: { x: 650, y: 450 }, data: ragData.find(d => d.id === 'city') },
  { id: 'research', type: 'custom', position: { x: 400, y: 500 }, data: ragData.find(d => d.id === 'research') },
  { id: 'memory', type: 'custom', position: { x: 150, y: 450 }, data: ragData.find(d => d.id === 'memory') },
  { id: 'finance', type: 'custom', position: { x: 100, y: 250 }, data: ragData.find(d => d.id === 'finance') },
];

const initialEdges = [
  { id: 'e-space', source: 'center', sourceHandle: 'top', target: 'space', animated: true, style: { stroke: '#475569' } },
  { id: 'e-doctor', source: 'center', sourceHandle: 'top', target: 'doctor', animated: true, style: { stroke: '#0d9488' } },
  { id: 'e-legal', source: 'center', sourceHandle: 'right', target: 'legal', animated: true, style: { stroke: '#2563eb' } },
  { id: 'e-city', source: 'center', sourceHandle: 'right', target: 'city', animated: true, style: { stroke: '#b45309' } },
  { id: 'e-research', source: 'center', sourceHandle: 'bottom', target: 'research', animated: true, style: { stroke: '#c2410c' } },
  { id: 'e-memory', source: 'center', sourceHandle: 'left', target: 'memory', animated: true, style: { stroke: '#db2777' } },
  { id: 'e-finance', source: 'center', sourceHandle: 'left', target: 'finance', animated: true, style: { stroke: '#4d7c0f' } },
];

export default function OverviewFlow({ onNodeClick }) {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={onNodeClick}
      nodeTypes={nodeTypes}
      fitView
      attributionPosition="bottom-right"
      minZoom={0.5}
      maxZoom={1.5}
    >
      <Background color="#333" gap={16} />
      <Controls />
    </ReactFlow>
  );
}
