export interface Project {
  name: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    name: 'Noteflux',
    description: 'Cross-platform desktop dictation app with system-level audio capture, global hotkeys, local (Whisper) + cloud transcription, and an LLM transformation pipeline for post-transcription formatting — works across any app or text field.',
    tags: ['Tauri', 'Rust', 'NextJS', 'Supabase', 'Svelte'],
    link: 'https://noteflux.app/',
    github: 'https://github.com/PriyeshPandey2000/noteflux-app',
  },
  {
    name: 'AI Video Clipper',
    description: 'Open-source alternative to OpusClip, Descript, and Submagic. Converts long-form video into viral short-form clips for TikTok, Reels, and YouTube Shorts — runs fully local, bring your own API key, no subscription, no watermark.',
    tags: ['Electron', 'TypeScript', 'React', 'Whisper', 'FFmpeg', 'SQLite'],
    github: 'https://github.com/PriyeshPandey2000/ai-video-clipper',
  },
  {
    name: 'Indian Bank Statement Parser',
    description: 'Converts Indian bank statement PDFs to structured CSV. Handles inconsistent formats across major Indian banks.',
    tags: ['TypeScript'],
    github: 'https://github.com/PriyeshPandey2000/indian-bank-statement-parser',
  },
];
