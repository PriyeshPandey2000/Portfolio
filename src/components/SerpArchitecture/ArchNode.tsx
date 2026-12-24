import { memo } from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import type { ArchNodeData } from './data';
import { NodeIcon } from './Detail';

function ArchNodeComponent({ data, selected }: NodeProps<Node<ArchNodeData>>) {
  return (
    <div
      style={{
        background: '#0A0A0A',
        border: `1px solid ${selected ? '#00FF94' : '#333333'}`,
        padding: '9px 13px',
        minWidth: 148,
        cursor: 'pointer',
        boxShadow: selected ? '0 0 18px rgba(0,255,148,0.25)' : 'none',
        transition: 'border-color 0.15s, box-shadow 0.15s',
        fontFamily: 'JetBrains Mono, monospace',
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        style={{ background: 'transparent', border: '1px solid #2A2A2A', width: 6, height: 6, top: -4 }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        style={{ background: 'transparent', border: '1px solid #2A2A2A', width: 6, height: 6, left: -4 }}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <NodeIcon data={data} size={18} />
        <div>
          <div
            style={{
              color: selected ? '#00FF94' : '#FFFFFF',
              fontSize: 12.5,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              transition: 'color 0.15s',
              whiteSpace: 'nowrap',
            }}
          >
            {data.label}
          </div>
          <div
            style={{
              color: '#9CA3AF',
              fontSize: 10.5,
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              marginTop: 3,
              whiteSpace: 'nowrap',
            }}
          >
            {data.sublabel}
          </div>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ background: 'transparent', border: '1px solid #2A2A2A', width: 6, height: 6, bottom: -4 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        style={{ background: 'transparent', border: '1px solid #2A2A2A', width: 6, height: 6, right: -4 }}
      />
    </div>
  );
}

export const ArchNode = memo(ArchNodeComponent);
