import { forwardRef } from 'react';
import type { CSSProperties } from 'react';

// Lights-off mode: a wall switch pinned to the corner, a full-screen darkness layer
// with a flashlight hole that follows the cursor, and fireflies drifting around.

const hash = (n: number) => {
  const x = Math.sin(n * 91.7 + 47.3) * 43758.5453;
  return x - Math.floor(x);
};

// small synthesized switch "clack"
export function clack(on: boolean) {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(on ? 190 : 140, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.04);
    g.gain.setValueAtTime(0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.07);
    setTimeout(() => ctx.close(), 300);
  } catch {
    /* silent */
  }
}

export function LightSwitch({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <div className={`switch-wrap ${dark ? 'is-dark' : ''}`}>
      <button
        type="button"
        className="light-switch"
        aria-pressed={dark}
        aria-label={dark ? 'Turn the lights on' : 'Turn the lights off'}
        title={dark ? 'lights on (L)' : 'lights off (L)'}
        onClick={onToggle}
      >
        <span className="switch-screw top" />
        <span className="switch-slot">
          <span className="switch-lever" />
        </span>
        <span className="switch-screw bottom" />
      </button>
      <span className="switch-doodle">{dark ? 'lights on ↑' : 'lights off? ↑'}</span>
    </div>
  );
}

export const Darkness = forwardRef<HTMLDivElement, { dark: boolean; flicker: boolean }>(function Darkness({ dark, flicker }, ref) {
  return <div ref={ref} className={`darkness ${dark ? 'is-on' : ''} ${flicker ? 'is-flicker' : ''}`} aria-hidden />;
});

export function LooseFireflies() {
  return (
    <div className="loose-flies" aria-hidden>
      {Array.from({ length: 22 }, (_, i) => (
        <i
          key={i}
          style={
            {
              left: `${4 + hash(i) * 92}%`,
              top: `${6 + hash(i + 30) * 88}%`,
              '--dx': `${(hash(i + 7) - 0.5) * 260}px`,
              '--dy': `${(hash(i + 11) - 0.5) * 200}px`,
              animationDuration: `${9 + hash(i + 3) * 9}s, ${1.2 + hash(i + 5) * 2.2}s`,
              animationDelay: `${-hash(i + 9) * 10}s, ${-hash(i + 13) * 3}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
