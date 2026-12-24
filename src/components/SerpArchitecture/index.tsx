import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ReactFlow, Background, Controls, type NodeMouseHandler } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './serp.css';
import { initialNodes, initialEdges } from './data';
import { ArchNode } from './ArchNode';
import { Detail, NodeIcon } from './Detail';

const nodeTypes = { archNode: ArchNode };
const WIDE = '(min-width: 1000px)';

export default function SerpArchitecture() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="serp">
      <div className="serp-head">
        <span className="serp-title">// system architecture</span>
        <span>{wide ? 'click any part to see how it works' : 'tap any part to see how it works'}</span>
      </div>
      {wide ? <Diagram /> : <PartList />}
    </div>
  );
}

/* ───────── wide screens: the diagram, with the explanation beside it ───────── */

function Diagram() {
  // starts on the first part, so it's clear what the panel is for
  const [index, setIndex] = useState(0);
  const current = initialNodes[index];
  const heading = useRef<HTMLElement>(null);

  // picking a part near the bottom: make sure its title is on screen
  const shown = useRef(index);
  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    heading.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }, [index]);

  const nodes = useMemo(() => initialNodes.map((n, i) => ({ ...n, selected: i === index })), [index]);
  const edges = useMemo(
    () =>
      initialEdges.map(e => {
        const touches = e.source === current.id || e.target === current.id;
        return { ...e, zIndex: touches ? 1 : 0, style: { ...e.style, ...(touches ? { stroke: '#00FF94', strokeWidth: 2 } : { opacity: 0.35 }) } };
      }),
    [current.id],
  );

  const onNodeClick: NodeMouseHandler = useCallback((_evt, node) => {
    setIndex(initialNodes.findIndex(n => n.id === node.id));
  }, []);

  return (
    <div className="serp-split">
      <div className="serp-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          fitView
          fitViewOptions={{ padding: 0.04 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable
          zoomOnScroll={false}
          zoomOnPinch
          panOnDrag
          preventScrolling={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#1c1c1c" gap={28} size={1} />
          <Controls showInteractive={false} style={{ background: '#121212', border: '1px solid #1F1F1F', borderRadius: 0, boxShadow: 'none' }} />
        </ReactFlow>
      </div>

      <div className="serp-side">
        <aside className="serp-panel" aria-live="polite">
          <div key={current.id} className="serp-fade">
            <header ref={heading}>
              <NodeIcon data={current.data} size={26} />
              <div>
                <h3>{current.data.label}</h3>
                <span>{current.data.sublabel}</span>
              </div>
            </header>
            <Detail data={current.data} />
          </div>
          <nav aria-label="Step through the system">
            <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>← back</button>
            <span>{index + 1} / {initialNodes.length}</span>
            <button type="button" disabled={index === initialNodes.length - 1} onClick={() => setIndex(index + 1)}>next →</button>
          </nav>
        </aside>
      </div>
    </div>
  );
}

/* ───────── phones: the same parts in order, opening in place ───────── */

function PartList() {
  return (
    <ol className="serp-list">
      {initialNodes.map(n => (
        <li key={n.id}>
          <details name="serp-part">
            <summary>
              <NodeIcon data={n.data} size={20} />
              <span>
                <b>{n.data.label}</b>
                <small>{n.data.sublabel}</small>
              </span>
            </summary>
            <Detail data={n.data} />
          </details>
        </li>
      ))}
    </ol>
  );
}
