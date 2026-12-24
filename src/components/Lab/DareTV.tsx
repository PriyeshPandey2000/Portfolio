import { useEffect, useRef, useState } from 'react';
import type { Doing, SceneId } from '../../data/lab';
import { AvatarBust, type Face } from './Avatar';
import './tv.css';

// The TV shows the one dare Priyesh is on right now. Nothing on: it waits for the next dare.

const LAPTOPS = ['#fde98a', '#f9c6dc', '#bfe3f7'];

/* ───────── the cartoons ───────── */

function Bust({ x, y, scale = 1, mood = 'calm' }: { x: number; y: number; scale?: number; mood?: Face }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={`tvp tvp-${mood}`}>
        <AvatarBust face={mood} />
      </g>
    </g>
  );
}

function DemoScene() {
  return (
    <>
      <rect width="480" height="320" fill="#33215c" />
      <path d="M0 250 H480 V320 H0 Z" fill="#241645" />
      <Bust x={8} y={16} scale={1.28} />
      {/* the phone */}
      <g className="tv-phone">
        <rect x="268" y="132" width="98" height="166" rx="13" fill="#0c0a09" className="ink" />
        <rect x="275" y="142" width="84" height="146" rx="7" fill="#f5f5f4" />
        <rect x="283" y="152" width="68" height="52" rx="4" fill="#00ff94" />
        <path d="M310 166 L328 178 L310 190 Z" fill="#0c0a09" />
        <path d="M283 216 H346 M283 227 H330" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
        <text x="283" y="256" className="tv-mono" fontSize="11">views: 4</text>
        <text x="283" y="274" className="tv-mono" fontSize="11">likes: 1</text>
      </g>
      <g className="tv-heart">
        <path d="M416 176 c-12 -16 -34 2 0 24 c34 -22 12 -40 0 -24 Z" fill="#f43f5e" className="ink" />
        <text x="418" y="228" textAnchor="middle" className="tv-hand" fontSize="22" fill="#fff">(it’s mom)</text>
      </g>
    </>
  );
}

function AskScene() {
  const says = ['wait, it’s free?', 'ok this is good', 'who are you?'];
  return (
    <>
      <rect width="480" height="320" fill="#0e5a5a" />
      <path d="M0 258 H480 V320 H0 Z" fill="#083c3e" />
      <Bust x={-12} y={20} scale={1.24} mood="shock" />
      {says.map((t, i) => {
        const y = 24 + i * 92;
        return (
          <g key={t} className="tv-say" style={{ animationDelay: `${i * 0.7}s` }}>
            <path d={`M196 ${y + 12} q0 -10 10 -10 h152 q10 0 10 10 v26 q0 10 -10 10 h-152 q-10 0 -10 -10 Z`} fill="#fff" className="ink" />
            <text x="282" y={y + 32} textAnchor="middle" className="tv-hand" fontSize="23">{t}</text>
            {/* a laptop with opinions */}
            <rect x="388" y={y - 2} width="72" height="50" rx="5" fill="#d6d3d1" className="ink" />
            <rect x="394" y={y + 4} width="60" height="38" rx="2" fill={LAPTOPS[i]} />
            <circle cx="413" cy={y + 18} r="3" />
            <circle cx="435" cy={y + 18} r="3" />
            <path d={i === 1 ? `M413 ${y + 28} q11 9 22 0` : `M413 ${y + 33} q11 -8 22 0`} fill="none" stroke="#0c0a09" strokeWidth="3" strokeLinecap="round" />
            <path d={`M380 ${y + 50} h88 l-5 8 h-78 Z`} fill="#a8a29e" className="ink" />
          </g>
        );
      })}
    </>
  );
}

function VoiceScene() {
  return (
    <>
      <rect width="480" height="320" fill="#b83a1b" />
      <path d="M0 250 H480 V320 H0 Z" fill="#7f2412" />
      <Bust x={-6} y={20} scale={1.26} mood="talk" />
      {/* mic */}
      <g>
        <path d="M196 320 L204 200" stroke="#0c0a09" strokeWidth="9" strokeLinecap="round" />
        <rect x="186" y="136" width="38" height="66" rx="19" fill="#a8a29e" className="ink" transform="rotate(5 205 169)" />
        <path d="M190 158 h32 M189 170 h32 M188 182 h32" stroke="#0c0a09" strokeWidth="2.5" />
      </g>
      {/* the post, exactly as spoken */}
      <g transform="rotate(2 350 130)">
        <rect x="246" y="48" width="210" height="150" rx="10" fill="#fff" className="ink" />
        <circle cx="268" cy="72" r="10" fill="#e3b08b" className="ink" />
        <text x="286" y="77" className="tv-mono" fontSize="12">priyesh</text>
        <rect x="404" y="63" width="40" height="18" rx="3" fill="#dc2626" />
        <text x="424" y="76" textAnchor="middle" className="tv-mono" fontSize="11" fill="#fff">LIVE</text>
        {['um. hi internet.', 'so. uh. I made', 'a thing. please', 'um. try it?'].map((t, i) => (
          <text key={t} x="260" y={108 + i * 24} className="tv-hand tv-line" fontSize="25" style={{ animationDelay: `${0.3 + i * 0.9}s` }}>
            {t}
          </text>
        ))}
      </g>
      <g className="tv-wave">
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={252 + i * 15} y="226" width="8" height="46" rx="4" fill="#00ff94" style={{ animationDelay: `${(i * 7) % 5 * -0.13}s` }} />
        ))}
      </g>
    </>
  );
}

/** Fits any dare: head down at the laptop. */
function WorkScene() {
  return (
    <>
      <rect width="480" height="320" fill="#1d4ed8" />
      <path d="M0 262 H480 V320 H0 Z" fill="#14318c" />
      <Bust x={104} y={2} scale={1.28} />
      <g className="tv-phone">
        <path d="M150 196 h180 q8 0 8 8 v80 h-196 v-80 q0 -8 8 -8 Z" fill="#d6d3d1" className="ink" />
        <path d="M122 284 h236 l-8 14 h-220 Z" fill="#a8a29e" className="ink" />
        <text x="240" y="250" textAnchor="middle" className="tv-mono" fontSize="26">{'</>'}</text>
      </g>
      {['tap', 'tap', 'tap'].map((t, i) => (
        <text key={i} x={[62, 372, 402][i]} y={[214, 176, 238][i]} className="tv-hand tv-line" fontSize="30" fill="#fff" style={{ animationDelay: `${i * 0.6}s` }}>
          {t}
        </text>
      ))}
    </>
  );
}

function NothingOn() {
  return (
    <>
      {['#f5f5f4', '#fde047', '#22d3ee', '#4ade80', '#e879f9', '#f87171', '#60a5fa'].map((c, i) => (
        <rect key={c} x={i * 68.6} width="69" height="320" fill={c} />
      ))}
      <rect x="84" y="104" width="312" height="96" fill="#0c0a09" />
      <text x="240" y="163" textAnchor="middle" className="tv-hand" fontSize="38" fill="#fff">waiting for a dare</text>
    </>
  );
}

const SCENES: Record<SceneId, { Scene: () => React.JSX.Element; caption: string }> = {
  work: { Scene: WorkScene, caption: 'he’s on it.' },
  demo: { Scene: DemoScene, caption: 'posted it. refreshing. refreshing.' },
  ask: { Scene: AskScene, caption: 'talking to actual humans.' },
  voice: { Scene: VoiceScene, caption: 'still talking.' },
};

/* ───────── the set ───────── */

export function DareTV({ now }: { now: Doing | null }) {
  const [turns, setTurns] = useState(0);
  const [joke, setJoke] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  // one channel only, and it knows it
  const turnKnob = () => {
    clearTimeout(timer.current);
    setTurns(n => n + 1);
    setJoke(true);
    timer.current = window.setTimeout(() => setJoke(false), 2200);
  };

  const show = now ? SCENES[now.scene ?? 'work'] : null;
  const caption = joke ? 'there’s only one channel.' : show?.caption;

  return (
    <div className="tv">
      <svg className="tv-ant" viewBox="0 0 220 90" aria-hidden>
        <path d="M110 88 L34 8 M110 88 L190 16" />
        <circle cx="34" cy="8" r="6" />
        <circle cx="190" cy="16" r="6" />
      </svg>
      <div className="tv-body">
        <div className="tv-bezel">
          <div className="tv-screen">
            <svg viewBox="0 0 480 320" className="tv-pic" preserveAspectRatio="xMidYMid slice" aria-hidden key={turns}>
              {show ? <show.Scene /> : <NothingOn />}
            </svg>
            {show && <span className="tv-live">● LIVE-ISH</span>}
            {caption && <span className="tv-caption">{caption}</span>}
            <i className="tv-static" key={`s${turns}`} />
            <i className="tv-scan" />
          </div>
        </div>
        <div className="tv-panel">
          <span className="tv-brand">DARE·TV</span>
          <button type="button" className="tv-knob" onClick={turnKnob} aria-label="Change channel">
            <i style={{ rotate: `${turns * 60 - 40}deg` }} />
          </button>
          <span className="tv-grille" aria-hidden />
        </div>
      </div>
      <span className="tv-leg l" />
      <span className="tv-leg r" />
    </div>
  );
}
