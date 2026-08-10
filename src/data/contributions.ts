export interface Contribution {
  repo: string;
  repoUrl: string;
  pr: string;
  url: string;
  description: string;
  status: 'merged' | 'open';
}

export const contributions: Contribution[] = [
  {
    repo: 'different-ai/openwork',
    repoUrl: 'https://github.com/different-ai/openwork',
    pr: 'fix(app): refresh artifact panel when agent modifies the open file',
    url: 'https://github.com/different-ai/openwork/pull/2939',
    description: 'Fixed stale artifact preview panel by including file mtime in React Query cache key and transcript-targets equality check — panel now updates live when agent writes a file.',
    status: 'merged',
  },
  {
    repo: 'palmier-io/palmier-pro',
    repoUrl: 'https://github.com/palmier-io/palmier-pro',
    pr: 'Fix set_clip_properties silently zeroing clip rotation on partial transform update',
    url: 'https://github.com/palmier-io/palmier-pro/pull/114',
    description: 'Fixed clip rotation being silently reset to 0° when agent called set_clip_properties with a partial transform — copy cur.rotation into the new transform, matching the existing pattern for flip flags.',
    status: 'merged',
  },
  {
    repo: 'palmier-io/palmier-pro',
    repoUrl: 'https://github.com/palmier-io/palmier-pro',
    pr: 'Fix writePosition corrupting fallback transform when position keyframes are active',
    url: 'https://github.com/palmier-io/palmier-pro/pull/115',
    description: 'Fixed writePosition overwriting clip transform.centerX/Y even with active keyframes — wrapped assignments in else to match writeRotation, writeScale, and writeTransform.',
    status: 'merged',
  },
  {
    repo: 'different-ai/openwork',
    repoUrl: 'https://github.com/different-ai/openwork',
    pr: 'feat(den-web): render LaTeX math in user message bubbles',
    url: 'https://github.com/different-ai/openwork/pull/2528',
    description: 'Built a dedicated math-only renderer for user message bubbles using KaTeX — handles $...$ inline and $$...$$ display math while rendering plain text verbatim, preventing markdown surprises.',
    status: 'open',
  },
  {
    repo: 'different-ai/openwork',
    repoUrl: 'https://github.com/different-ai/openwork',
    pr: 'fix(app): restore per-session agent selection when switching between sessions',
    url: 'https://github.com/different-ai/openwork/pull/3475',
    description: 'Added per-session agent store keyed by session ID in localStorage — switching between sessions now restores the correct agent instead of overwriting all sessions with a single global slot.',
    status: 'open',
  },
  {
    repo: 'palmier-io/palmier-pro',
    repoUrl: 'https://github.com/palmier-io/palmier-pro',
    pr: 'Fix add_clips leaving stranded audio when overwriting linked clips',
    url: 'https://github.com/palmier-io/palmier-pro/pull/124',
    description: 'Fixed add_clips leaving orphaned audio fragments when overwriting linked V+A pairs — now clears partner tracks before placement so clips don\'t double-play under a spurious second audio track.',
    status: 'open',
  },
  {
    repo: 'palmier-io/palmier-pro',
    repoUrl: 'https://github.com/palmier-io/palmier-pro',
    pr: 'Add duplicate_clips agent tool',
    url: 'https://github.com/palmier-io/palmier-pro/pull/176',
    description: 'New duplicate_clips agent tool that copies timeline clips in one undoable step via the existing editor duplication path — preserves all keyframes, effects, fades, and linked A/V partners.',
    status: 'open',
  },
];
