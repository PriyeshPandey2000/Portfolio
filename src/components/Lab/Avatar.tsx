import './avatar.css';

// Priyesh, the cartoon. Full body in the lab hero, waist up on the TV and the homepage.
// Coordinates: 210 x 290 canvas, head centred on (105, 82).

export type Face = 'calm' | 'smile' | 'talk' | 'shock';
type Gaze = { x: number; y: number };

function Head({ face, gaze, worried, bigEyes }: { face: Face; gaze: Gaze; worried: boolean; bigEyes?: boolean }) {
  return (
    <>
      <rect className="c-skin" x="97" y="108" width="16" height="16" rx="4" />
      <circle className="c-skin" cx="71" cy="86" r="7" />
      <circle className="c-skin" cx="139" cy="86" r="7" />
      <ellipse className="c-skin c-face" cx="105" cy="82" rx="34" ry="38" />
      <path
        className="c-hair"
        d="M69 82 Q62 46 92 38 Q100 26 116 34 Q128 28 134 42 Q146 50 141 80 Q138 64 128 60 Q122 68 108 62 Q98 70 86 63 Q80 72 69 82 Z"
      />
      <path className="c-hair" d="M96 38 Q102 22 112 30 Q110 34 104 38 Z" />
      <g className="char-brows">
        <path className="c-brow" d={worried ? 'M83 69 L98 64' : 'M83 66 L98 66'} />
        <path className="c-brow" d={worried ? 'M112 64 L127 69' : 'M112 66 L127 66'} />
      </g>
      <g className="av-eyes">
        <ellipse className="c-eye" cx="91" cy="80" rx={bigEyes ? 9 : 7} ry={bigEyes ? 11 : 8} />
        <ellipse className="c-eye" cx="119" cy="80" rx={bigEyes ? 9 : 7} ry={bigEyes ? 11 : 8} />
        <g className="av-gaze" style={{ transform: `translate(${gaze.x}px, ${gaze.y}px)` }}>
          <circle className="c-pupil" cx="91" cy="81" r={bigEyes ? 2.4 : 3.6} />
          <circle className="c-pupil" cx="119" cy="81" r={bigEyes ? 2.4 : 3.6} />
          <circle className="c-glint" cx="92.4" cy="79.4" r="1.1" />
          <circle className="c-glint" cx="120.4" cy="79.4" r="1.1" />
        </g>
      </g>
      {/* thin frames */}
      <rect className="c-specs" x="78.5" y="69" width="25" height="23" rx="9" />
      <rect className="c-specs" x="106.5" y="69" width="25" height="23" rx="9" />
      <path className="c-specs" d="M103.5 78 Q105 76.5 106.5 78 M78.5 78 L72 77 M131.5 78 L138 77" />
      <ellipse className="c-blush" cx="80" cy="97" rx="6" ry="3.5" />
      <ellipse className="c-blush" cx="130" cy="97" rx="6" ry="3.5" />
      {face === 'smile' && <path className="c-mouth-open" d="M93 98 Q105 116 117 98 Z" />}
      {face === 'shock' && <ellipse className="c-mouth-open" cx="105" cy="103" rx={bigEyes ? 7 : 4.5} ry={bigEyes ? 9 : 5.5} />}
      {face === 'talk' && <ellipse className="c-mouth-open av-talk" cx="105" cy="103" rx="7" ry="6" />}
      {face === 'calm' && <path className="c-mouth" d={worried ? 'M96 102 Q101 98 105 101 Q110 104 114 100' : 'M95 99 Q105 108 115 99'} />}
      {worried && <path className="char-sweat" d="M142 56 C 138 63, 139 68, 143 68 C 147 68, 148 63, 142 56 Z" />}
    </>
  );
}

/** Head, shoulders and chest. */
export function AvatarBust({ face, worried = true }: { face: Face; worried?: boolean }) {
  return (
    <g className="av">
      <path className="c-hoodie" d="M64 130 Q105 112 146 130 L158 260 L52 260 Z" />
      <path className="c-hood" d="M80 124 Q105 146 130 124" />
      <path className="c-string" d="M97 134 L95 160 M113 134 L115 160" />
      <text className="c-logo" x="105" y="182" textAnchor="middle">{'</>'}</text>
      <g className="tvp-head">
        <Head face={face} gaze={{ x: 0, y: 0 }} worried={worried} bigEyes={face === 'shock'} />
      </g>
    </g>
  );
}

/** Standing, holding a very empty wallet. */
export function AvatarFull({ face, gaze, broke }: { face: Face; gaze: Gaze; broke: boolean }) {
  return (
    <g className="av char-all">
      {/* legs + shoes */}
      <path className="c-pants" d="M86 204 L84 262 L101 262 L103 204 Z" />
      <path className="c-pants" d="M107 204 L109 262 L126 262 L124 204 Z" />
      <path className="c-shoe" d="M76 274 L76 268 Q78 261 86 261 L102 261 L104 274 Z" />
      <path className="c-shoe" d="M106 274 L108 261 L124 261 Q134 261 136 268 L136 274 Z" />
      <path className="c-stripe" d="M84 268 L96 266 M114 266 L126 268" />

      <g className="char-torso">
        <path className="c-hoodie" d="M64 130 Q105 112 146 130 L151 210 Q105 221 59 210 Z" />
        <path className="c-hood" d="M80 124 Q105 146 130 124" />
        <path className="c-pocket" d="M82 182 Q105 188 128 182 L124 202 Q105 206 86 202 Z" />
        <path className="c-string" d="M97 134 L95 160 M113 134 L115 160" />
        <circle className="c-aglet" cx="95" cy="162" r="2.4" />
        <circle className="c-aglet" cx="115" cy="162" r="2.4" />
        <text className="c-logo" x="105" y="152" textAnchor="middle">{'</>'}</text>

        <g className="char-arm-l">
          <path className="c-arm-out" d="M70 136 Q60 168 90 178" />
          <path className="c-arm" d="M70 136 Q60 168 90 178" />
          <circle className="c-skin" cx="91" cy="178" r="7.5" />
        </g>
        <g className="char-arm-r">
          <path className="c-arm-out" d="M140 136 Q150 168 120 178" />
          <path className="c-arm" d="M140 136 Q150 168 120 178" />
          <circle className="c-skin" cx="119" cy="178" r="7.5" />
        </g>

        {/* the (empty) wallet */}
        <g className="char-wallet">
          <rect className="c-wallet" x="89" y="164" width="32" height="18" rx="3" />
          <path className="c-wallet-in" d="M92 168 L118 168" />
          {broke ? (
            <g className="char-moth">
              <path d="M0 0 C -6 -6, -11 -2, -7 3 Z M0 0 C 6 -6, 11 -2, 7 3 Z" />
              <line x1="0" y1="-1" x2="0" y2="3" />
            </g>
          ) : (
            <text className="c-cash" x="105" y="166" textAnchor="middle">$</text>
          )}
        </g>
      </g>

      <g className="char-head">
        <Head face={face} gaze={gaze} worried={broke} />
      </g>
    </g>
  );
}
