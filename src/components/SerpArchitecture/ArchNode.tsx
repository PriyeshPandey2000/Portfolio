import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { ArchNodeData } from './data';

function ArchNodeComponent({ data, selected }: NodeProps<ArchNodeData>) {
  return (
    <div
      style={{
        background: '#0A0A0A',
        border: `1px solid ${selected ? '#00FF94' : '#1F1F1F'}`,
        padding: '9px 13px',
        minWidth: 148,
        cursor: 'pointer',
        boxShadow: selected ? '0 0 18px rgba(0,255,148,0.10)' : 'none',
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
        {data.iconPath ? (
          <img
            src={data.iconPath === 'bullmq' ? `/icons/bullmq.png` : `/icons/${data.iconPath}.svg`}
            alt={data.label}
            style={{ width: 15, height: 15, objectFit: 'contain', flexShrink: 0, opacity: 0.9 }}
          />
        ) : (
          <span style={{ fontSize: 13, lineHeight: 1, flexShrink: 0 }}>{data.icon}</span>
        )}
        <div>
          <div
            style={{
              color: selected ? '#00FF94' : '#FFFFFF',
              fontSize: 10,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              transition: 'color 0.15s',
              whiteSpace: 'nowrap',
            }}
          >
            {data.label}
          </div>
          <div
            style={{
              color: '#555B6E',
              fontSize: 8.5,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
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
