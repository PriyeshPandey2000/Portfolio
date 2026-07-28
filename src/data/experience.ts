export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export const experience: Experience[] = [
  {
    role: 'Member of Technical Staff',
    company: 'Sphota',
    period: 'Jun 2024 – Present',
    location: 'Bangalore, India',
    bullets: [
      'Architected distributed SERP scraping platform end-to-end — Puppeteer with anti-detection (rotating proxies, browser fingerprint spoofing, timezone/patch-level masking); job queue via NestJS + BullMQ/Redis with retry, rate limiting, and multi-provider failover.',
      'Engineered microservices architecture with scraper, crawler, and Redis queue manager as independent pods on GKE — horizontally autoscaled; multi-tenant org management with RBAC, per-org scheduling, and retry mechanisms.',
      'Built full-stack dashboard in Remix (React) + TanStack Table for paginated/sortable job data, real-time scraper status tracking, and org-level management.',
    ],
    stack: ['NestJS', 'Remix', 'TypeScript', 'Prisma', 'MySQL', 'Redis', 'BullMQ', 'Docker', 'Kubernetes', 'GCP'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Gammaprep',
    period: 'Mar 2024 – May 2024',
    location: 'Remote, India',
    bullets: [
      'Built production website from scratch with course purchase flows, Google Sign-in, and dashboard with multi-course support.',
      'Integrated PhonePe Payment Gateway for production payments.',
    ],
    stack: ['NextJS', 'NodeJS', 'React', 'MongoDB'],
  },
  {
    role: 'SDE Intern',
    company: 'DesiQnA',
    period: 'Apr 2023 – Sep 2023',
    location: 'Mumbai, India',
    bullets: [
      'Built responsive web section for ITJOBXS platform.',
      'Implemented user verification/auth and bot detection; integrated Google Recaptcha.',
    ],
    stack: ['React', 'NodeJS'],
  },
];
