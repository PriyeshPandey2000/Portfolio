import type { ArchNodeData } from './data';

export function NodeIcon({ data, size }: { data: ArchNodeData; size: number }) {
  if (!data.iconPath) return <span style={{ fontSize: size - 2, lineHeight: 1 }}>{data.icon}</span>;
  const src = data.iconPath === 'bullmq' ? '/icons/bullmq.png' : `/icons/${data.iconPath}.svg`;
  return <img src={src} alt="" style={{ width: size, height: size, objectFit: 'contain', flexShrink: 0, opacity: 0.9 }} />;
}

/** What a component does, why it's there, and what happens when it breaks. */
export function Detail({ data }: { data: ArchNodeData }) {
  const { what, why, failures, tech } = data.detail;
  return (
    <div className="serp-detail">
      <p className="serp-what">{what}</p>

      <h4>Why it’s built this way</h4>
      <p>{why}</p>

      <h4>When it breaks</h4>
      <dl>
        {failures.map(f => {
          // written as "problem → what happens"
          const [problem, ...rest] = f.split(' → ');
          return (
            <div key={f}>
              <dt>{problem}</dt>
              {rest.length > 0 && <dd>→ {rest.join(' → ')}</dd>}
            </div>
          );
        })}
      </dl>

      {tech.length > 0 && (
        <ul>
          {tech.map(t => <li key={t}>{t}</li>)}
        </ul>
      )}
    </div>
  );
}
