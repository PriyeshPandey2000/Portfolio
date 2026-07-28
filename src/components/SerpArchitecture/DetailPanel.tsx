import type { Node } from '@xyflow/react';
import type { ArchNodeData } from './data';

interface Props {
  node: Node<ArchNodeData> | null;
  onClose: () => void;
}

export function DetailPanel({ node, onClose }: Props) {
  if (!node) return null;
  const d = node.data.detail;

  return (
    <div
      style={{
        borderTop: '1px solid #1F1F1F',
        padding: '16px',
        fontFamily: 'JetBrains Mono, monospace',
        background: '#121212',
        animation: 'serpFadeIn 0.12s ease-out',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {node.data.iconPath ? (
            <img
              src={(node.data.iconPath as string) === 'bullmq' ? `/icons/bullmq.png` : `/icons/${node.data.iconPath as string}.svg`}
              alt={node.data.label as string}
              style={{ width: 18, height: 18, objectFit: 'contain', opacity: 0.9 }}
            />
          ) : (
            <span style={{ fontSize: 18, lineHeight: 1 }}>{node.data.icon}</span>
          )}
          <div>
            <div style={{ color: '#00FF94', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {node.data.label}
            </div>
            <div style={{ color: '#374151', fontSize: 8.5, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>
              {node.data.sublabel}
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            color: '#374151',
            fontSize: 9,
            cursor: 'pointer',
            background: 'none',
            border: '1px solid #1F1F1F',
            padding: '3px 8px',
            fontFamily: 'JetBrains Mono, monospace',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            transition: 'color 0.1s, border-color 0.1s',
          }}
          onMouseEnter={e => {
            (e.target as HTMLButtonElement).style.color = '#9CA3AF';
            (e.target as HTMLButtonElement).style.borderColor = '#374151';
          }}
          onMouseLeave={e => {
            (e.target as HTMLButtonElement).style.color = '#374151';
            (e.target as HTMLButtonElement).style.borderColor = '#1F1F1F';
          }}
        >
          ✕ close
        </button>
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px', marginBottom: 14 }}>
        <Section label="WHAT" content={d.what} />
        <Section label="WHY CHOSEN" content={d.why} />
      </div>

      {/* Tech tags */}
      {d.tech.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <Label>TECH</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 5 }}>
            {d.tech.map(t => (
              <span
                key={t}
                style={{
                  border: '1px solid #1F1F1F',
                  padding: '2px 8px',
                  fontSize: 9,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#6B7280',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Connects + Failures */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 24px' }}>
        <div>
          <Label>CONNECTS</Label>
          {d.connects.map(c => (
            <div key={c} style={{ color: '#4B5563', fontSize: 9.5, marginTop: 4, lineHeight: 1.5 }}>{c}</div>
          ))}
        </div>
        <div>
          <Label>FAILURE MODES</Label>
          {d.failures.map(f => (
            <div key={f} style={{ color: '#4B5563', fontSize: 9.5, marginTop: 4, lineHeight: 1.5 }}>{f}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ color: '#555B6E', fontSize: 8.5, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
      {children}
    </div>
  );
}

function Section({ label, content }: { label: string; content: string }) {
  return (
    <div>
      <Label>{label}</Label>
      <div style={{ color: '#6B7280', fontSize: 10, lineHeight: 1.65, marginTop: 5 }}>{content}</div>
    </div>
  );
}
