import { useCallback, useEffect, useRef, useState } from 'react';
import { FLAGSHIP, OTHER_APPS, X_HANDLE, X_URL, doingNow, sampleDoing, sampleTried, tried } from '../../data/lab';
import { DareTV } from './DareTV';
import { Hero } from './Hero';
import { Darkness, LightSwitch, LooseFireflies, clack } from './Lights';
import { Wall, loadMine, saveMine, type MyDare } from './Wall';
import './lab.css';

export default function LabPage() {
  const [mine, setMine] = useState<MyDare[]>(loadMine);
  const onSent = (d: MyDare) => {
    const next = [d, ...mine.filter(m => m.dare !== d.dare)].slice(0, 5);
    setMine(next);
    saveMine(next);
  };

  // ── lights off ──
  const [dark, setDark] = useState(false);
  const [flicker, setFlicker] = useState(false);
  const darkRef = useRef<HTMLDivElement>(null);
  const darkNow = useRef(dark);
  darkNow.current = dark;
  // "move your cursor" hint: shows when the lights go off, hides once they've looked around
  const [lookedAround, setLookedAround] = useState(false);
  const travel = useRef<{ x: number; y: number; d: number } | null>(null);

  const toggleLights = useCallback(() => {
    const next = !darkNow.current;
    setDark(next);
    if (next) {
      setLookedAround(false);
      travel.current = null;
    }
    clack(!next);
    if (!next) {
      setFlicker(true);
      setTimeout(() => setFlicker(false), 900);
    }
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      darkRef.current?.style.setProperty('--fx', `${e.clientX}px`);
      darkRef.current?.style.setProperty('--fy', `${e.clientY}px`);
      if (!darkNow.current) return;
      const t = travel.current;
      if (!t) {
        travel.current = { x: e.clientX, y: e.clientY, d: 0 };
        return;
      }
      t.d += Math.hypot(e.clientX - t.x, e.clientY - t.y);
      t.x = e.clientX;
      t.y = e.clientY;
      if (t.d > 700) setLookedAround(true);
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, [contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'l' || e.key === 'L') toggleLights();
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [toggleLights]);

  return (
    <div className={`lab-page ${dark ? 'is-dark' : ''}`}>
      <nav className="lab-nav">
        <a href="/" className="hud-btn hud-home">← priyesh</a>
        <a href={X_URL} target="_blank" rel="noopener noreferrer" className="hud-btn">X ↗</a>
      </nav>

      <Hero dark={dark} onSent={onSent} />
      <OnAir />
      <Wall mine={mine} />
      <Logbook />
      <Apps />

      <footer className="lab-foot">
        <a href={X_URL} target="_blank" rel="noopener noreferrer">I post every result on X · @{X_HANDLE} ↗</a>
      </footer>

      <LightSwitch dark={dark} onToggle={toggleLights} />
      <Darkness ref={darkRef} dark={dark} flicker={flicker} />
      {dark && !lookedAround && (
        <div className="dark-hint" role="status">
          <span className="dark-hint-icon">🔦</span>
          move your cursor to look around
          <small>press L or hit the switch to turn the lights back on</small>
        </div>
      )}
      {dark && <LooseFireflies />}
    </div>
  );
}

// examples fill the page while developing, until the first real entry
const sample = import.meta.env.DEV && !doingNow && tried.length === 0;
const now = sample ? sampleDoing : doingNow;
const list = sample ? sampleTried : tried;
const SampleTag = () => (sample ? <span className="sample-tag">example, only visible on your machine</span> : null);

/* ───────── on the TV: the dare he's doing now ───────── */

function OnAir() {
  const goDare = () => {
    const box = document.getElementById('dare');
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    box?.focus({ preventScroll: true });
  };
  return (
    <section id="now" className="lab-sec">
      <header className="sec-head">
        <h2 className="sec-title">on TV right now</h2>
        <SampleTag />
      </header>
      <div className="onair">
        <DareTV now={now} />
        <div>
          <p className="onair-dare">{now ? now.dare : 'nothing yet.'}</p>
          <p className="onair-by">{now ? `${now.by ? `Dared by ${now.by}` : 'I dared myself'}. The result goes in the list below, good or bad.` : 'I’m between dares. The next one could be yours.'}</p>
          <button type="button" className="onair-next" onClick={goDare}>{now ? 'give me the next one ↑' : 'dare me ↑'}</button>
        </div>
      </div>
    </section>
  );
}

/* ───────── what I tried ───────── */

function Logbook() {
  const users = list.reduce((n, t) => n + t.users, 0);

  return (
    <section id="tried" className="lab-sec">
      <header className="sec-head">
        <h2 className="sec-title">how it went</h2>
        <SampleTag />
      </header>

      <div className="logbook">
        {list.length > 0 ? (
          <ol className="log-list">
            {list.map((t, i) => (
              <li key={i} className="log-row">
                <div className="log-what">
                  <p className="log-dare">{t.dare}</p>
                  <p className="log-note">{t.note}</p>
                  <span className="log-by">{byline(t.by)}</span>
                </div>
                <div className="log-num"><b>{t.users > 0 ? `+${t.users}` : 0}</b> {t.users === 1 ? 'user' : 'users'}</div>
                <div className="log-num"><b>${t.earned}</b> earned</div>
                <span className={`log-stamp is-${t.verdict}`}>{t.verdict}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="log-empty">No results yet. They’ll show up here, flops included.</p>
        )}
        {list.length > 0 && (
          <p className="log-total">
            {list.length} {list.length === 1 ? 'dare' : 'dares'} done, {users} new {users === 1 ? 'user' : 'users'}
          </p>
        )}
      </div>
    </section>
  );
}

const byline = (name?: string) => (name ? `dared by ${name}` : 'I dared myself');

/* ───────── apps ───────── */

function Apps() {
  return (
    <section id="apps" className="lab-sec">
      <header className="sec-head">
        <h2 className="sec-title">the apps</h2>
        <p className="sec-sub">NoteFlux is my main focus right now. The other two are free and still in early stages. Try them and tell me what breaks.</p>
      </header>

      <article className="flag">
        <div className="flag-copy">
          <h3 className="flag-name">{FLAGSHIP.name}</h3>
          <p className="flag-tagline">{FLAGSHIP.tagline}</p>
          <p className="flag-pitch">{FLAGSHIP.pitch}</p>
          <p className="flag-price">{FLAGSHIP.price}</p>
          <a className="cta-primary" href={FLAGSHIP.link} target="_blank" rel="noopener noreferrer">{FLAGSHIP.cta} →</a>
        </div>
        <div className="flag-media"><NoteFluxDemo /></div>
      </article>

      <div className="cards">
        {OTHER_APPS.map(a => (
          <article key={a.id} className={`card card-${a.id}`}>
            <h3 className="card-name">{a.name}</h3>
            <p className="card-pitch">{a.pitch}</p>
            {a.id === 'clipper' ? <ClipperDemo /> : <ShotDemo />}
            <ul className="card-points">
              {a.points.map(t => <li key={t}>{t}</li>)}
            </ul>
            <a className="card-link" href={a.link} target="_blank" rel="noopener noreferrer">Free and open source on GitHub ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}

/* AI Clipper: a long video's waveform gets scanned, the best moments light up, a vertical short comes out */
const CLIP_BARS = Array.from({ length: 34 }, (_, i) => 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 0.75);
const CLIP_PICKS = [[6, 10], [19, 23], [27, 31]];
const CLIP_CAPS = ['nobody tells you this', 'about shipping', 'side projects'];

function ClipperDemo() {
  const picked = (i: number) => CLIP_PICKS.findIndex(([a, b]) => i >= a && i <= b);
  return (
    <div className="clip-demo" aria-hidden>
      <div className="clip-track">
        {CLIP_BARS.map((h, i) => {
          const p = picked(i);
          return <i key={i} className={p >= 0 ? `is-pick pick-${p}` : ''} style={{ height: `${h * 100}%` }} />;
        })}
        <span className="clip-head" />
        <span className="clip-len">2:14:08</span>
      </div>
      <span className="clip-arrow">→</span>
      <div className="clip-phone">
        <span className="clip-screen">
          {CLIP_CAPS.map((c, i) => (
            <b key={c} className={`clip-cap cap-${i}`}>{c}</b>
          ))}
        </span>
      </div>
    </div>
  );
}

/* DiffTrail: a page covered by a cookie banner, cleaned up, then captured */
function ShotDemo() {
  return (
    <div className="shot" aria-hidden>
      <div className="shot-page">
        <b />
        <i />
        <i />
        <i className="short" />
        <span className="shot-cookie">
          we value your privacy <u>accept all 947</u>
        </span>
        <span className="shot-flash" />
      </div>
      <span className="clip-arrow">→</span>
      <div className="shot-out">
        <b />
        <i />
        <i />
        <i className="short" />
        <small>clean.png</small>
      </div>
    </div>
  );
}

/* Animated product demo: hotkey → listening → raw transcript → formatted text */
const DEMO_RAW = 'uh remind me to buy milk eggs and um bread tomorrow';
const DEMO_STEPS = [
  { key: 'idle', ms: 1300 },
  { key: 'listen', ms: 2000 },
  { key: 'raw', ms: 2000 },
  { key: 'format', ms: 3200 },
] as const;

function NoteFluxDemo() {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(reduced ? 3 : 0);
  const [typed, setTyped] = useState(reduced ? DEMO_RAW.length : 0);

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setStep(s => (s + 1) % DEMO_STEPS.length), DEMO_STEPS[step].ms);
    return () => clearTimeout(t);
  }, [step, reduced]);

  useEffect(() => {
    if (reduced) return;
    if (step !== 2) {
      setTyped(step === 3 ? DEMO_RAW.length : 0);
      return;
    }
    let i = 0;
    const iv = setInterval(() => {
      i += 2;
      setTyped(Math.min(i, DEMO_RAW.length));
      if (i >= DEMO_RAW.length) clearInterval(iv);
    }, 28);
    return () => clearInterval(iv);
  }, [step, reduced]);

  const k = DEMO_STEPS[step].key;
  return (
    <div className="demo" aria-label="Animated demo: hold a hotkey, speak, and NoteFlux types clean formatted text" role="img">
      <div className="demo-bar">
        <span className="demo-dots"><i /><i /><i /></span>
        <span className="demo-app">Slack — #groceries</span>
        <span className={`demo-key ${k === 'listen' ? 'is-down' : ''}`}>fn</span>
      </div>
      <div className="demo-body">
        {k === 'idle' && <p className="demo-hint">hold <b>fn</b> and talk…</p>}
        {k === 'listen' && (
          <div className="demo-listen">
            <span className="demo-rec" /> listening
            <span className="demo-wave">
              {Array.from({ length: 18 }).map((_, i) => (
                <i key={i} style={{ animationDelay: `${(i % 6) * 90}ms` }} />
              ))}
            </span>
          </div>
        )}
        {k === 'raw' && (
          <p className="demo-raw">
            {DEMO_RAW.slice(0, typed)}
            <span className="demo-caret" />
          </p>
        )}
        {k === 'format' && (
          <div className="demo-formatted">
            <p className="demo-raw is-old">{DEMO_RAW}</p>
            <p className="demo-out"><b>Tomorrow:</b></p>
            <ul className="demo-out">
              <li>Milk</li>
              <li>Eggs</li>
              <li>Bread</li>
            </ul>
            <span className="demo-badge">✓ formatted by LLM</span>
          </div>
        )}
      </div>
    </div>
  );
}
