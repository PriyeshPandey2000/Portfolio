// Everything on /dare that changes over time lives here.
//
// When a good dare lands in your email: add it to `queue`, keeping their exact words
// (that is how the page tells the sender "yours, it's in").
//
// When you finish a dare:
//   1. add a line to `tried` (newest first) with the real numbers
//   2. set `doingNow` to the next dare (it plays on the TV), or null
//   3. update GOAL.earned if money came in

export const X_HANDLE = 'priyesh_exe';
export const X_URL = `https://x.com/${X_HANDLE}`;

// Web3Forms access key (web3forms.com): emails you each dare. It is meant to be public.
// Empty: the form pretends to send while developing, and shows an error on the live site.
export const WEB3FORMS_KEY = 'b9304287-8d9c-44f1-8f40-c2de359db2b3';

export const GOAL = {
  earned: 0, // dollars earned from the apps
  target: 10,
};

/* ───────── dares ───────── */

// Which cartoon plays on the TV. 'work' (typing at a laptop) fits any dare.
export type SceneId = 'work' | 'demo' | 'ask' | 'voice';

export interface Doing {
  dare: string; // finishes "I dare you to…"
  by?: string; // who gave it; blank = Priyesh dared himself
  scene?: SceneId; // default 'work'
}

export interface Tried {
  dare: string;
  by?: string;
  verdict: 'worked' | 'flopped';
  note: string; // what really happened, one line
  users: number; // new users it brought
  earned: number; // dollars it brought
}

// Real entries only.
export const doingNow: Doing | null = { dare: 'post a NoteFlux demo in one Mac community', scene: 'demo' };
export const tried: Tried[] = [];
// Dares from other people, waiting their turn. Use their name only if they gave one; never their email.
export const queue: { dare: string; by?: string }[] = [];

// Invented examples so the design can be judged. They only ever show on your own machine
// (dev server), and disappear once there is a real entry above.
export const sampleDoing: Doing = { dare: 'post a NoteFlux demo in one Mac community', scene: 'demo' };
export const sampleTried: Tried[] = [
  { dare: 'let 5 strangers try it while I watch and say nothing', by: 'sam', verdict: 'worked', note: 'painful to watch. 4 of them kept it.', users: 4, earned: 0 },
  { dare: 'cold email 10 people who type all day', by: 'riya', verdict: 'flopped', note: '1 reply. it said “unsubscribe”.', users: 0, earned: 0 },
];

// Placeholder examples that type themselves in the dare box.
export const DARE_EXAMPLES = [
  'call 5 strangers and pitch NoteFlux',
  'ask 3 Mac YouTubers to try it',
  'do a whole workday using only your voice',
  'post a demo every day for a week',
];

// What the character says while idling (cycles).
export const CHARACTER_LINES = [
  'go on. dare me.',
  'still at $0. still believing.',
  'nothing illegal please.',
  'I ship things. nobody pays. yet.',
  'I’ll post it even if it flops.',
];

/* ───────── apps ───────── */

export const FLAGSHIP = {
  name: 'NoteFlux',
  tagline: 'Write 4x faster using your voice.',
  pitch: 'Hold a key, talk, and clean text shows up in any app on your Mac. Windows has a waitlist.',
  price: 'Free with local models. AI cleanup is a monthly subscription.',
  cta: 'Try it free',
  link: 'https://noteflux.app/',
};

export interface OtherApp {
  id: 'clipper' | 'difftrail'; // picks the little demo on the card
  name: string;
  pitch: string;
  points: string[];
  link: string;
}

export const OTHER_APPS: OtherApp[] = [
  {
    id: 'clipper',
    name: 'AI Clipper',
    pitch: 'Long video in, ready-to-post vertical shorts out.',
    points: ['No watermark', 'Captions burned in', 'Desktop app'],
    link: 'https://github.com/PriyeshPandey2000/ai-video-clipper',
  },
  {
    id: 'difftrail',
    name: 'DiffTrail',
    pitch: 'Screenshot API you host yourself. It kills cookie banners first.',
    points: ['Full page or one element', 'Dark mode', 'Blocks ads and popups'],
    link: 'https://github.com/PriyeshPandey2000/DiffTrail',
  },
];
