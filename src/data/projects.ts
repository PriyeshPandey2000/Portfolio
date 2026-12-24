export interface Project {
  name: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    name: 'NoteFlux',
    description: 'Mac dictation app (Windows waitlist open) with system-level audio capture, global hotkeys, local (Whisper) + cloud transcription, and an LLM transformation pipeline for post-transcription formatting — works across any app or text field.',
    tags: ['Tauri', 'Rust', 'NextJS', 'Supabase', 'Svelte'],
    link: 'https://noteflux.app/',
  },
  {
    name: 'AI Video Clipper',
    description: 'Open-source alternative to OpusClip, Descript, and Submagic. Converts long-form video into viral short-form clips for TikTok, Reels, and YouTube Shorts — runs fully local, bring your own API key, no subscription, no watermark.',
    tags: ['Electron', 'TypeScript', 'React', 'Whisper', 'FFmpeg', 'SQLite'],
    github: 'https://github.com/PriyeshPandey2000/ai-video-clipper',
  },
  {
    name: 'Indian Bank Statement Parser',
    description: 'Converts bank statement PDFs from 6 Indian banks into structured CSV. Detects the bank automatically, reads multi-page tables, and checks every row against the running balance. Improved OCR recall from 74% to 99.6%.',
    tags: ['TypeScript', 'Express', 'NextJS', 'Tesseract OCR'],
    github: 'https://github.com/PriyeshPandey2000/indian-bank-statement-parser',
  },
];
