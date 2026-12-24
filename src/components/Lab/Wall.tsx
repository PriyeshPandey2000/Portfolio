import { doingNow, queue, tried } from '../../data/lab';

// The dares waiting their turn. Everyone sees `queue`; a visitor also sees the dares
// they sent themselves (kept in their own browser) until Priyesh has read them.

export interface MyDare {
  dare: string;
  by?: string;
}

const KEY = 'my-dares';
const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export function loadMine(): MyDare[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter(d => typeof d?.dare === 'string').slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function saveMine(list: MyDare[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* private window: it still shows until they leave */
  }
}

export function Wall({ mine }: { mine: MyDare[] }) {
  const isMine = (dare: string) => mine.some(m => same(m.dare, dare));
  // once a dare is in the data file, the public copy replaces the private one
  const published = [...queue, ...tried, ...(doingNow ? [doingNow] : [])];
  const unread = mine.filter(m => !published.some(p => same(p.dare, m.dare)));
  if (queue.length + unread.length === 0) return null;

  return (
    <section id="next" className="lab-sec">
      <header className="sec-head">
        <h2 className="sec-title">dares waiting</h2>
        <p className="sec-sub">I pick the next one from here.</p>
      </header>
      <ul className="wall">
        {unread.map(d => (
          <li key={`mine-${d.dare}`} className="wall-note is-mine">
            <p>{d.dare}</p>
            <span>yours. only you see it until I read it.</span>
          </li>
        ))}
        {queue.map(d => (
          <li key={d.dare} className="wall-note">
            <p>{d.dare}</p>
            <span>{isMine(d.dare) ? 'yours. I read it, it’s in.' : d.by ? `from ${d.by}` : 'from a stranger'}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
