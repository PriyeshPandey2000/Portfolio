import type { Node, Edge } from '@xyflow/react';

export interface NodeDetail {
  what: string;
  tech: string[];
  why: string;
  connects: string[];
  failures: string[];
}

export interface ArchNodeData {
  label: string;
  sublabel: string;
  icon: string;        // fallback emoji
  iconPath?: string;   // /icons/{iconPath}.svg
  detail: NodeDetail;
  [key: string]: unknown;
}

export const initialNodes: Node<ArchNodeData>[] = [
  {
    id: 'api',
    type: 'archNode',
    position: { x: 500, y: 10 },
    data: {
      label: 'NestJS API',
      sublabel: 'Entry Point',
      icon: '⚡',
      iconPath: 'nestjs',
      detail: {
        what: 'REST gateway that receives scraping jobs, validates org-level permissions, and applies per-tenant rate limits before enqueuing.',
        tech: ['NestJS', 'TypeScript'],
        why: 'Decorator-based Guards made per-org RBAC middleware clean. DI simplified multi-tenant context injection across every route.',
        connects: ['→ BullMQ Queue', '← Remix Dashboard'],
        failures: ['Rate limit breach → 429', 'Invalid org context → 403'],
      },
    },
  },
  {
    id: 'queue',
    type: 'archNode',
    position: { x: 280, y: 125 },
    data: {
      label: 'BullMQ Queue',
      sublabel: 'Job Scheduler · Redis',
      icon: '📬',
      iconPath: 'bullmq',
      detail: {
        what: 'Persistent job queue backed by Redis. Manages retry logic, job priority, and rate-limiting across all worker pods independently.',
        tech: ['BullMQ', 'Redis'],
        why: 'BullMQ gives atomic job state transitions via Lua scripts. Redis persistence ensures zero job loss on pod restart.',
        connects: ['← NestJS API', '→ Queue Manager Pod', '→ Crawler Pod'],
        failures: ['Redis OOM → jobs stall in-memory', 'Queue backpressure → delayed processing'],
      },
    },
  },
  {
    id: 'queuemanager',
    type: 'archNode',
    position: { x: 730, y: 125 },
    data: {
      label: 'Queue Manager Pod',
      sublabel: 'GKE · Orchestrator',
      icon: '🔀',
      iconPath: 'kubernetes',
      detail: {
        what: 'Independent GKE pod that owns queue orchestration — enforces per-org rate limits, applies multi-provider failover logic, and manages job priority across tenants.',
        tech: ['NestJS', 'BullMQ', 'Redis', 'Kubernetes'],
        why: 'Separating queue management from the crawler means rate-limit policy changes and failover logic can be deployed independently without touching scraping code.',
        connects: ['← BullMQ Queue', '→ Crawler Pod'],
        failures: ['Pod restart → stateless, Redis holds all state', 'Failover loop → exponential backoff cap prevents storm'],
      },
    },
  },
  {
    id: 'workers',
    type: 'archNode',
    position: { x: 50, y: 275 },
    data: {
      label: 'Crawler Pod',
      sublabel: 'GKE · Autoscaled',
      icon: '⚙️',
      iconPath: 'kubernetes',
      detail: {
        what: 'Core scraping engine. Pulls jobs from BullMQ, launches Puppeteer sessions, applies anti-detection, routes through proxy, and stores results. Scales independently on GKE.',
        tech: ['NestJS', 'Puppeteer', 'Kubernetes', 'Docker', 'GCP'],
        why: 'Isolated from the dashboard pod so CPU-heavy browser sessions never contend with web traffic. GKE HPA on queue depth gives elastic throughput.',
        connects: ['← BullMQ Queue', '→ Puppeteer Browser', '→ Proxy Pool'],
        failures: ['Pod OOMKill → BullMQ requeues job automatically', 'Node eviction → graceful shutdown + retry with backoff'],
      },
    },
  },
  {
    id: 'proxy',
    type: 'archNode',
    position: { x: 860, y: 275 },
    data: {
      label: 'Proxy Pool',
      sublabel: 'Rotating · Multi-Provider',
      icon: '🌐',
      iconPath: 'nginx',
      detail: {
        what: 'Manages rotating residential proxies across multiple providers. Auto-failover to next provider if upstream returns non-2xx.',
        tech: ['TypeScript', 'Redis'],
        why: 'Single-provider dependency is a reliability risk. Multi-provider failover keeps SERP scrape success rate high under bans.',
        connects: ['← Worker Pods', '→ Puppeteer Browser'],
        failures: ['Provider ban → rotate to backup provider', 'All proxies exhausted → job retry with exponential backoff'],
      },
    },
  },
  {
    id: 'browser',
    type: 'archNode',
    position: { x: 450, y: 430 },
    data: {
      label: 'Puppeteer Browser',
      sublabel: 'Anti-Detection Chrome',
      icon: '🖥️',
      iconPath: 'puppeteer',
      detail: {
        what: 'Headless Chrome with fingerprint spoofing — timezone, patch-level, user-agent, WebGL vendor. Routes all traffic through proxy.',
        tech: ['Puppeteer', 'TypeScript'],
        why: 'Google fingerprints headless browsers via WebGL, navigator patches, and timing. Masking these eliminates most bot detection signals.',
        connects: ['← Worker Pods', '← Proxy Pool', '→ Google SERP'],
        failures: ['Captcha hit → retry with new proxy + fresh fingerprint', 'JS challenge → new browser session'],
      },
    },
  },
  {
    id: 'google',
    type: 'archNode',
    position: { x: 450, y: 545 },
    data: {
      label: 'Google SERP',
      sublabel: 'Target',
      icon: '🔍',
      iconPath: 'google',
      detail: {
        what: 'The scrape target. Returns HTML containing organic results, ad slots, knowledge panels, and local packs.',
        tech: [],
        why: 'External dependency — no choice. Design around its rate limits, captchas, and layout changes.',
        connects: ['← Puppeteer Browser', '→ HTML Parser'],
        failures: ['429 / captcha → proxy rotation + retry', 'Layout change → parser selector update needed'],
      },
    },
  },
  {
    id: 'parser',
    type: 'archNode',
    position: { x: 450, y: 650 },
    data: {
      label: 'HTML Parser',
      sublabel: 'SERP Extraction',
      icon: '🔬',
      iconPath: 'html5',
      detail: {
        what: 'Extracts organic results, ad slots, featured snippets, and local packs from raw HTML. Normalizes output to typed schema.',
        tech: ['TypeScript', 'Cheerio'],
        why: 'Regex on raw HTML is fragile. Cheerio gives jQuery-style selectors that survive minor DOM attribute changes.',
        connects: ['← Google SERP', '→ MySQL / Prisma'],
        failures: ['Google DOM change → partial parse + alert', 'Missing field → nullable schema field with fallback'],
      },
    },
  },
  {
    id: 'db',
    type: 'archNode',
    position: { x: 200, y: 790 },
    data: {
      label: 'MySQL + Prisma',
      sublabel: 'Persistence',
      icon: '🗄️',
      iconPath: 'prisma',
      detail: {
        what: 'Stores jobs, SERP results, org configs, and full retry history. Prisma ORM with typed migrations ensures schema consistency.',
        tech: ['MySQL', 'Prisma', 'TypeScript'],
        why: 'Relational model fits the multi-tenant org → job → result hierarchy. Prisma migrations prevent schema drift across environments.',
        connects: ['← HTML Parser', '← NestJS API', '→ Remix Dashboard'],
        failures: ['Connection pool exhaustion → queue backup', 'Schema mismatch → migration required before deploy'],
      },
    },
  },
  {
    id: 'dashboard',
    type: 'archNode',
    position: { x: 760, y: 790 },
    data: {
      label: 'Scraper Pod',
      sublabel: 'Full-Stack Dashboard · GKE',
      icon: '📊',
      iconPath: 'remix',
      detail: {
        what: 'Full-stack Remix app serving the dashboard — org settings, job creation, paginated/sortable job table via TanStack Table, and scraper status views. Runs as own GKE pod.',
        tech: ['Remix', 'React', 'TanStack Table', 'Chakra UI', 'TypeScript'],
        why: 'Keeping dashboard in its own pod means UI traffic never shares resources with the CPU-heavy crawler. Remix loaders colocate data fetching with routes — no extra API layer.',
        connects: ['← MySQL / Prisma', '→ NestJS API'],
        failures: ['Large result sets → cursor-based pagination', 'Pod restart → stateless, recovers instantly'],
      },
    },
  },
];

const HOT = { stroke: '#00FF94', strokeWidth: 1 };
const REF = { stroke: '#A1A1AA', strokeWidth: 1 };

export const initialEdges: Edge[] = [
  { id: 'api-queue',       source: 'api',          target: 'queue',        type: 'smoothstep', animated: true,  style: HOT },
  { id: 'queue-qm',        source: 'queue',        target: 'queuemanager', type: 'smoothstep', animated: true,  style: HOT },
  { id: 'qm-workers',      source: 'queuemanager', target: 'workers',      type: 'smoothstep', animated: true,  style: HOT },
  { id: 'workers-proxy',   source: 'workers',      target: 'proxy',        type: 'smoothstep', animated: false, style: REF },
  { id: 'workers-browser', source: 'workers', target: 'browser',   type: 'smoothstep', animated: true,  style: HOT },
  { id: 'proxy-browser',   source: 'proxy',   target: 'browser',   type: 'smoothstep', animated: true,  style: HOT },
  { id: 'browser-google',  source: 'browser', target: 'google',    type: 'smoothstep', animated: true,  style: HOT },
  { id: 'google-parser',   source: 'google',  target: 'parser',    type: 'smoothstep', animated: true,  style: HOT },
  { id: 'parser-db',       source: 'parser',  target: 'db',        type: 'smoothstep', animated: true,  style: HOT },
  { id: 'db-dashboard',    source: 'db',      target: 'dashboard', type: 'smoothstep', animated: false, style: REF },
  { id: 'dashboard-api',   source: 'dashboard', target: 'api',     type: 'smoothstep', animated: false, style: REF },
];
