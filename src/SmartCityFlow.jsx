import React, { useState, useCallback } from 'react';
import ReactFlow, { Background, Controls, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from './CustomNode';
import { smartCityData } from './smartCityData';

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  { id: 'master', type: 'custom', position: { x: 400, y: 50 }, data: smartCityData.find(d => d.id === 'master') },
  { id: 'l1', type: 'custom', position: { x: 400, y: 180 }, data: smartCityData.find(d => d.id === 'l1') },
  { id: 'l2', type: 'custom', position: { x: 400, y: 310 }, data: smartCityData.find(d => d.id === 'l2') },
  { id: 'l3', type: 'custom', position: { x: 400, y: 440 }, data: smartCityData.find(d => d.id === 'l3') },
  { id: 'l4', type: 'custom', position: { x: 180, y: 570 }, data: smartCityData.find(d => d.id === 'l4') },
  { id: 'l5', type: 'custom', position: { x: 620, y: 570 }, data: smartCityData.find(d => d.id === 'l5') },
];

const initialEdges = [
  { id: 'e-m-l1', source: 'master', target: 'l1', animated: true, style: { stroke: '#a855f7' } },
  { id: 'e-l1-l2', source: 'l1', target: 'l2', animated: true, style: { stroke: '#3b82f6' } },
  { id: 'e-l2-l3', source: 'l2', target: 'l3', animated: true, style: { stroke: '#10b981' } },
  { id: 'e-l3-l4', source: 'l3', target: 'l4', animated: true, style: { stroke: '#f59e0b' }, label: 'Anomaly Detected', labelBgStyle: { fill: '#1e293b' }, labelStyle: { fill: '#94a3b8' } },
  { id: 'e-l3-l5', source: 'l3', target: 'l5', animated: true, style: { stroke: '#f59e0b' }, label: 'Strategic Planning', labelBgStyle: { fill: '#1e293b' }, labelStyle: { fill: '#94a3b8' } },
];

export default function SmartCityFlow({ onNodeClick }) {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );
  
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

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
