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
];
