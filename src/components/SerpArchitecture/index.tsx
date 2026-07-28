import { useState, useCallback } from 'react';
import { ReactFlow, Background, Controls, type Node, type NodeMouseHandler } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { initialNodes, initialEdges, type ArchNodeData } from './data';
import { ArchNode } from './ArchNode';
import { DetailPanel } from './DetailPanel';

const nodeTypes = { archNode: ArchNode };

export default function SerpArchitecture() {
  const [selected, setSelected] = useState<Node<ArchNodeData> | null>(null);

  const onNodeClick: NodeMouseHandler = useCallback((_evt, node) => {
    setSelected(prev => prev?.id === node.id ? null : (node as Node<ArchNodeData>));
  }, []);

  const onPaneClick = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <div style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      {/* Canvas header */}
      <div
        style={{
          padding: '10px 16px',
          borderBottom: '1px solid #1F1F1F',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ color: '#00FF94', fontSize: 9.5, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          // system architecture
        </span>
        <span style={{ color: '#6B7280', fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          select a component to go in depth
        </span>
      </div>

      {/* React Flow canvas */}
      <div style={{ height: 900, width: '100%', background: '#121212' }}>
        <ReactFlow
          nodes={initialNodes.map(n => ({
            ...n,
            selected: n.id === selected?.id,
          }))}
          edges={initialEdges}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          fitView
          fitViewOptions={{ padding: 0.06 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={true}
          zoomOnScroll={false}
          zoomOnPinch={true}
          panOnDrag={true}
          preventScrolling={false}
          proOptions={{ hideAttribution: true }}
          style={{ background: '#121212' }}
          defaultEdgeOptions={{
            style: { strokeWidth: 1 },
          }}
        >
          <Background color="#141414" gap={28} size={1} />
          <Controls
            style={{
              background: '#121212',
              border: '1px solid #1F1F1F',
              borderRadius: 0,
              boxShadow: 'none',
            }}
            showInteractive={false}
          />
        </ReactFlow>
      </div>

      {/* Detail panel */}
      <DetailPanel node={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
