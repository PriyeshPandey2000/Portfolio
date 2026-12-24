import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, FormEvent, RefObject } from 'react';
import { CHARACTER_LINES, DARE_EXAMPLES, FLAGSHIP, GOAL, WEB3FORMS_KEY, X_HANDLE, X_URL } from '../../data/lab';
import { AvatarFull } from './Avatar';
import type { MyDare } from './Wall';

const money = (n: number) => `$${n.toFixed(2)}`;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── hero ───────── */

export function Hero({ dark, onSent }: { dark: boolean; onSent: (d: MyDare) => void }) {
  const [listening, setListening] = useState(false);
  const [cheer, setCheer] = useState(0);
  const box = useRef<HTMLTextAreaElement>(null);

  return (
    <section className="lab-sec lab-hero">
      <div className="hero-copy">
        <h1 className="hero-title">
          Dare me to get my <span>first paying user.</span>
        </h1>
        <p className="hero-desc">
          I’m Priyesh. <a href="#apps">I build apps</a>, and they’ve made me {GOAL.earned > 0 ? money(GOAL.earned) : '$0'} so far. Right now I’m all in on{' '}
          <a href={FLAGSHIP.link} target="_blank" rel="noopener noreferrer">{FLAGSHIP.name}</a>, a Mac app that types what you say. Give me a dare. I’ll post what
          happened, even if it flops.
        </p>
        <DareBox inputRef={box} onListening={setListening} onSent={d => { setCheer(n => n + 1); onSent(d); }} />
      </div>
      <div className="hero-stage">
        <Character dark={dark} listening={listening} cheer={cheer} onPoke={() => box.current?.focus()} />
        <MoneyJar />
      </div>
    </section>
  );
}

/* ───────── the dare box ───────── */

async function sendDare(payload: Record<string, string | undefined>) {
  if (!WEB3FORMS_KEY) {
    // never pretend on the live site: a dare that goes nowhere should say so
    if (!import.meta.env.DEV) throw new Error('WEB3FORMS_KEY is not set');
    await new Promise(r => setTimeout(r, 600));
    return;
  }
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: 'New dare from your site', from_name: 'Dare Me', ...payload }),
  });
  if (!res.ok) throw new Error(String(res.status));
}

/** Types the example dares in and out while the box is empty. */
function useTypedExample(active: boolean) {
  const [shown, setShown] = useState(DARE_EXAMPLES[0]);
  useEffect(() => {
    if (!active || reducedMotion()) return;
    let example = 0;
    let n = DARE_EXAMPLES[0].length;
    let step = -1;
    let id = 0;
    const tick = () => {
      n += step;
      const full = DARE_EXAMPLES[example];
      setShown(full.slice(0, n));
      let wait = step > 0 ? 45 : 18;
      if (n >= full.length) {
        step = -1;
        wait = 2200;
      } else if (n <= 0) {
        example = (example + 1) % DARE_EXAMPLES.length;
        step = 1;
        wait = 300;
      }
      id = window.setTimeout(tick, wait);
    };
    id = window.setTimeout(tick, 2200);
    return () => clearTimeout(id);
  }, [active]);
  return shown;
}

function DareBox({ inputRef, onListening, onSent }: { inputRef: RefObject<HTMLTextAreaElement | null>; onListening: (v: boolean) => void; onSent: (d: MyDare) => void }) {
  const [text, setText] = useState('');
  const [by, setBy] = useState('');
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'sent'>('idle');
  const [sentText, setSentText] = useState('');
  const example = useTypedExample(!text && status !== 'sent');
  const ready = text.trim().length > 0;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!ready || hp || status === 'sending') return;
    setStatus('sending');
    try {
      await sendDare({ dare: text.trim(), by: by.trim() || undefined, email: email.trim() || undefined });
      setSentText(text.trim());
      setText('');
      setStatus('sent');
      onListening(false);
      onSent({ dare: text.trim(), by: by.trim() || undefined });
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="dare-box is-sent" role="status">
        <span className="dare-label">oh no. got it.</span>
        <p className="dare-sent">“{sentText}”</p>
        <p className="dare-fine">
          It’s in my inbox, and <a href="#next">on the wall below</a>. If I pick it, it goes on the TV{by.trim() ? ' with your name on it' : ''}.{email.trim() ? ' I’ll email you how it went.' : ''}
        </p>
        <button type="button" className="dare-again" onClick={() => setStatus('idle')}>dare me again →</button>
      </div>
    );
  }

  return (
    <form className="dare-box" onSubmit={submit}>
      <label className="dare-label" htmlFor="dare">I dare you to…</label>
      <textarea
        id="dare"
        ref={inputRef}
        className="dare-input"
        rows={2}
        maxLength={300}
        value={text}
        placeholder={example}
        onFocus={() => onListening(true)}
        onBlur={() => onListening(false)}
        onChange={e => setText(e.target.value)}
      />
      {ready && (
        <div className="dare-who">
          <input value={by} maxLength={40} placeholder="name or @handle (optional)" aria-label="Name or handle (optional)" onChange={e => setBy(e.target.value)} />
          <input type="email" value={email} placeholder="email, to hear how it went (optional)" aria-label="Email (optional, private)" onChange={e => setEmail(e.target.value)} />
        </div>
      )}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden value={hp} onChange={e => setHp(e.target.value)} name="company" />
      <div className="dare-row">
        <span className="dare-fine" role={status === 'error' ? 'alert' : undefined}>
          {status === 'error' ? (
            <>That didn’t send. DM me on X instead: <a href={X_URL} target="_blank" rel="noopener noreferrer">@{X_HANDLE}</a></>
          ) : ready ? 'your email stays private' : 'no signup'}
        </span>
        <button type="submit" className="dare-go" disabled={!ready || status === 'sending'}>
          {status === 'sending' ? 'sending…' : status === 'error' ? 'try again' : 'send dare →'}
        </button>
      </div>
    </form>
  );
}

// slot-machine roll that lands on the real number
function Odometer({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const [rolling, setRolling] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setRolling(true);
    let n = 0;
    const id = window.setInterval(() => {
      n++;
      if (n > 14) {
        clearInterval(id);
        setShown(value);
        setRolling(false);
        return;
      }
      setShown(Math.random() * 9.99);
    }, 70);
    return () => clearInterval(id);
  }, [value]);
  return <span className={`goal-amt ${rolling ? 'is-rolling' : ''}`}>{money(shown)}</span>;
}

/* ───────── the money jar ───────── */

const JAR_PATH =
  'M50 34 L50 50 C50 62 18 66 18 92 L18 212 C18 224 28 232 40 232 L140 232 C152 232 162 224 162 212 L162 92 C162 66 130 62 130 50 L130 34 Z';
const COIN_H = 14; // each $1 stacks one coin; 10 coins reach the goal line
const GOAL_Y = 222 - COIN_H * 10;

function MoneyJar() {
  const coins = Math.min(Math.floor(GOAL.earned), GOAL.target);
  const done = GOAL.earned >= GOAL.target;
  const [shake, setShake] = useState(0);
  const empty = coins === 0;

  return (
    <div className={`mjar ${done ? 'is-done' : ''}`}>
      <button
        type="button"
        className={`mjar-btn ${shake ? 'is-shaking' : ''}`}
        key={shake}
        onClick={() => setShake(n => n + 1)}
        aria-label={`Money jar: ${money(GOAL.earned)} of ${money(GOAL.target)}. Each dollar drops a coin in.`}
      >
        <svg viewBox="0 0 180 240" className="mjar-svg" aria-hidden>
          <defs>
            <linearGradient id="mjar-glass" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.02" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path d={JAR_PATH} fill="url(#mjar-glass)" />
          <ellipse cx="90" cy="229" rx="70" ry="4" className="mjar-floor" />

          {/* goal line */}
          <line x1="22" x2="158" y1={GOAL_Y} y2={GOAL_Y} className="mjar-goal" />
          <text x="154" y={GOAL_Y - 6} textAnchor="end" className="mjar-goal-txt">$10 line</text>

          {/* coins */}
          {Array.from({ length: coins }, (_, i) => (
            <g key={i} className="mjar-coin" style={{ animationDelay: `${600 + i * 160}ms` }}>
              <ellipse cx={90 + ((i * 37) % 9) - 4} cy={222 - i * COIN_H} rx="30" ry="7" className="coin-side" />
              <ellipse cx={90 + ((i * 37) % 9) - 4} cy={218 - i * COIN_H} rx="30" ry="7" className="coin-top" />
              <text x={90 + ((i * 37) % 9) - 4} y={221 - i * COIN_H} textAnchor="middle" className="coin-mark">$</text>
            </g>
          ))}

          {/* empty jar life: a cobweb, a dust bunny, and where the first coin goes */}
          {empty && (
            <g className="mjar-empty">
              <path className="web" d="M131 66 L158 92 M131 66 L146 96 M131 66 L156 76 M139 74 Q147 74 152 82 M136 80 Q143 84 149 90" />
              <ellipse cx="90" cy="218" rx="30" ry="7" className="coin-ghost" />
              <text x="90" y="200" textAnchor="middle" className="ghost-txt">first $1 goes here</text>
              <g className="dust">
                <circle cx="44" cy="224" r="4" />
                <circle cx="49" cy="222" r="3" />
              </g>
            </g>
          )}

          {/* glass front */}
          <path d={JAR_PATH} className="mjar-outline" />
          <path className="mjar-shine" d="M32 102 L32 200" />
          <path className="mjar-shine thin" d="M42 86 q 6 -9 16 -12" />
          <rect x="46" y="28" width="88" height="10" rx="3" className="mjar-rim" />
          <rect x="44" y="12" width="92" height="18" rx="4" className="mjar-lid" />
          <rect x="84" y="15" width="12" height="5" rx="2" className="mjar-slot" />
        </svg>
        <span className="mjar-label">
          <b>first $10</b>
          <small>{empty ? 'still empty' : done ? 'DONE 🎉' : `${coins} of 10 coins`}</small>
        </span>
        {shake > 0 && empty && <span className="mjar-echo">*echo*</span>}
      </button>
      <div className="mjar-nums">
        <Odometer value={GOAL.earned} />
        <span className="goal-of">/ {money(GOAL.target)}</span>
      </div>
    </div>
  );
}

/* ───────── the character ───────── */

type Mood = 'idle' | 'poked' | 'happy';

function Character({ dark, listening, cheer, onPoke }: { dark: boolean; listening: boolean; cheer: number; onPoke: () => void }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState<Mood>('idle');
  const [line, setLine] = useState(0);
  const [override, setOverride] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [typed, setTyped] = useState(0);
  const pokes = useRef(0);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  // eyes follow the cursor
  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = svgRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.28;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 220);
        setGaze({ x: (dx / d) * 3.2 * k, y: (dy / d) * 3 * k });
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // idle chatter
  useEffect(() => {
    if (listening) return;
    const id = window.setInterval(() => setLine(l => (l + 1) % CHARACTER_LINES.length), 5200);
    return () => clearInterval(id);
  }, [listening]);

  // celebrate when a dare comes in
  const firstCheer = useRef(cheer);
  useEffect(() => {
    if (cheer === firstCheer.current) return;
    setMood('happy');
    setOverride('oh no. dare received 😅');
    later(() => setMood('idle'), 1800);
    later(() => setOverride(null), 3600);
  }, [cheer]);

  const text = dark
    ? 'who turned off the lights?!'
    : override ?? (listening ? 'go on, I’m listening…' : hover ? 'got a dare for me?' : CHARACTER_LINES[line]);

  // typewriter
  useEffect(() => {
    setTyped(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(text.length);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i++;
      setTyped(i);
      if (i >= text.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [text]);

  const poke = () => {
    pokes.current++;
    setMood('poked');
    later(() => setMood(m => (m === 'poked' ? 'idle' : m)), 450);
    if (pokes.current >= 6 && !listening) {
      setOverride('ok ok I get it. just tell me what to do 😅');
      later(() => setOverride(null), 2600);
      pokes.current = 0;
    }
    onPoke();
  };

  const broke = GOAL.earned <= 0;

  return (
    <div className={`char mood-${mood} ${listening ? 'is-listening' : ''}`}>
      <div className="char-bubble" aria-live="polite">
        <span>{text.slice(0, typed)}</span>
        <span className="char-bubble-ghost" aria-hidden>{text.slice(typed)}</span>
      </div>

      <button
        type="button"
        className="char-btn"
        onClick={poke}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        aria-label="Priyesh, the character. Click to dare him."
      >
        <svg ref={svgRef} viewBox="0 0 210 290" className="char-svg" aria-hidden>
          <ellipse className="char-shadow" cx="105" cy="282" rx="58" ry="7" />
          <AvatarFull face={mood === 'happy' ? 'smile' : mood === 'poked' ? 'shock' : 'calm'} gaze={gaze} broke={broke} />

          {/* reactions */}
          {mood === 'poked' && <text className="char-bang" x="160" y="44">!</text>}
          {mood === 'happy' &&
            Array.from({ length: 10 }, (_, i) => (
              <text
                key={i}
                className="char-confetti"
                x="105"
                y="60"
                style={{ '--a': `${-80 + i * 18}deg`, '--d': `${70 + (i % 3) * 22}px`, animationDelay: `${i * 25}ms` } as CSSProperties}
              >
                {i % 3 === 0 ? '$' : i % 3 === 1 ? '✦' : '♥'}
              </text>
            ))}
        </svg>
      </button>

      <span className="char-name">priyesh · v0.0 · $0 club</span>
    </div>
  );
}
