// Everything the site says lives in this file. Edit copy here, not in components.
//
// Ground rules for this file: every claim must be checkable against a repo, the résumé,
// a certificate, or something Devansh confirmed. No invented metrics.

export const PROFILE = {
  name: 'Devansh Rai',
  email: 'idevanshrai@gmail.com',
  location: 'Lucknow, India',
  github: 'https://github.com/idevanshrai',
  linkedin: 'https://www.linkedin.com/in/idevanshrai/',
  resume: '/resume.pdf',
  headline: 'Building software and applied AI systems.',
  // One or two sentences, plain words. Used in the hero, the terminal and play mode.
  intro:
    'Final-year Computer Science (AI) student at VIT. I work across backends, APIs and frontends, and on the AI parts in between: retrieval, speech, tool use.',
  about: [
    'I’m studying Computer Science with a specialisation in Artificial Intelligence at VIT, graduating in 2027. This summer I interned at IBM India Software Labs, where I built the retrieval pipeline for an offline clinical decision-support tool.',
    'What I enjoy most is the engineering around a model: getting data in cleanly, making results checkable, and putting an interface on top that people can actually use. I started out building competition robots, which is where the habit of making things that have to work outside a demo came from.',
  ],
  facts: [
    { k: 'Based in', v: 'Lucknow, India' },
    { k: 'Studying', v: 'B.Tech CS (AI), VIT · 2027' },
    { k: 'Most recently', v: 'Summer Intern, IBM India Software Labs' },
    { k: 'Works in', v: 'Python · TypeScript · C++ · Java' },
  ],
};

export interface Role {
  org: string;
  role: string;
  period: string;
  place?: string;
  points: string[];
  tags?: string[];
}

export const EXPERIENCE: Role[] = [
  {
    org: 'IBM India Software Labs',
    role: 'Summer Intern',
    // Certificate: 8-week Summer Internship Program 2026 from 6 July 2026. Résumé: Jul – Sep 2026.
    period: 'Jul — Sep 2026',
    place: 'Lucknow',
    points: [
      'Worked on an offline clinical decision-support tool for liver disease that retrieves from medical textbooks and guidelines and generates diagnostic reports with a locally run open-source medical LLM.',
      'Built the retrieval pipeline: PDF ingestion, recursive chunking with metadata, BAAI/bge-small-en-v1.5 embeddings (384-dimensional, normalised) and semantic search over a vector database, across roughly 1,111 chunks of hepatology reference material.',
      'Designed a verification layer that flags fabricated tests, contradicted lab values and untraceable findings in the model’s output, catching failures that prompt instructions alone did not prevent.',
    ],
    tags: ['RAG', 'Sentence Transformers', 'Vector search', 'Local LLMs'],
  },
  {
    org: 'Centre for e-Governance (MeitY)',
    role: 'Software Development Intern',
    period: 'May — Jun 2025',
    place: 'Lucknow',
    points: [
      'Built digital tools for AI Pragya, an AI-awareness and digital-literacy initiative.',
      'Technical work covered Google Cloud APIs, Cloudflare, database mapping, QR-code generation and image compression.',
    ],
    tags: ['Google Cloud APIs', 'Cloudflare', 'Databases'],
  },
];

export const EDUCATION = [
  { school: 'Vellore Institute of Technology', what: 'B.Tech Computer Science with Artificial Intelligence', period: '2023 — 2027' },
  { school: 'City Montessori School', what: 'ISC · Student Government, Robotics Club', period: '2021 — 2023' },
];

/* ── Creative and community ────────────────────────────────────────────────
 * Kept short on purpose: it supports the engineering story, it isn't the story.
 */
export const COMMUNITY: { org: string; kind: string; role: string; period?: string; note: string; tags: string[] }[] = [
  {
    org: 'TheCatalyst',
    kind: 'NGO',
    role: 'Co-Head, Social Media',
    note: 'Co-led the NGO’s social media: planning, design and posting.',
    tags: ['Leadership', 'Design', 'Social media'],
  },
  {
    org: 'VIT E-Cell',
    kind: 'Entrepreneurship cell',
    role: 'Social Media Team',
    note: 'Design and content for the university’s entrepreneurship cell.',
    tags: ['Design', 'Content'],
  },
  {
    org: 'CodeDay Lucknow',
    kind: 'Hackathon chapter',
    role: 'Volunteer & Social Media',
    period: 'Apr — Aug 2024',
    note: 'Volunteered at high-school hackathons, ran Python, Git and AI workshops, and handled the chapter’s social media.',
    tags: ['Events', 'Workshops', 'Social media'],
  },
];

export const AWARDS = [
  { what: 'Commended by India’s Defence Minister', where: 'Top 3% academic performance nationally', year: '' },
  { what: '2nd place, RoboRace + Judge’s Choice', where: 'IARRC, University of Waterloo', year: '2019' },
  { what: '1st place, RoboSumo & Robo War', where: 'Robotex India', year: '' },
  { what: '1st place, RoboRace', where: 'Entente', year: '2022' },
  { what: '1st place, Zonal round', where: 'Techfest', year: '2020' },
];

/* ── Projects ──────────────────────────────────────────────────────────────
 * Exactly four. Each one is written from its source code, not its README.
 * The long version of each lives in src/content/caseStudies.ts.
 */
export type Visual =
  | { type: 'image'; src: string; alt: string; width: number; height: number }
  | { type: 'pipeline'; steps: { label: string; detail: string }[] };

export interface Project {
  slug: string;
  name: string;
  subtitle?: string;
  year: string;
  kind: string;
  blurb: string;
  role: string;
  stack: string[];
  repo?: string;
  live?: string;
  /** a plain status line: what state the project is honestly in */
  status: string;
  /** Problem → Approach → Implementation → Outcome, one sentence each */
  summary: { problem: string; approach: string; implementation: string; outcome: string };
  visual: Visual;
}

export const WORK: Project[] = [
  {
    slug: 'satellite-collision-predictor',
    name: 'Satellite Collision Predictor',
    subtitle: 'Orbital Analysis',
    year: '2025 — 26',
    kind: 'Conjunction screening',
    blurb:
      'Finds when two satellites pass closest, and how close, from public orbital data. It can screen one object or the whole catalogue, and shows the result on a 3D globe.',
    role: 'Solo: maths, backend, frontend, tests',
    stack: ['Python', 'Flask', 'SGP4', 'NumPy', 'SciPy', 'three.js', 'Web Workers'],
    repo: 'https://github.com/idevanshrai/satellite-collsion-predictor',
    status: 'Working locally · 93 tests passing · not deployed',
    summary: {
      problem:
        'Objects in low Earth orbit close at up to ~15 km/s. Sampling positions every few minutes (my first version) lands thousands of kilometres from the real closest approach.',
      approach:
        'Propagate on a coarse grid, then refine every local minimum with a bounded search. For the full catalogue, use a k-d tree whose search radius guarantees no close pass falls between samples.',
      implementation:
        'Flask API over vectorised SGP4 with NumPy and SciPy, plus a CelesTrak TLE cache that refreshes every 6 h. The three.js frontend propagates ~15k objects in a Web Worker; every number it shows comes from the backend.',
      outcome:
        'In one local run it screened 18,433 objects over 24 h in about 43 s, checking 56 million nearby pairs instead of 170 million. It reports miss-distance bands and an upper bound on collision probability, never a Pc it can’t justify.',
    },
    visual: {
      type: 'image',
      src: '/work/satellite/traffic.webp',
      alt: 'Orbital Analysis: a 3D globe with about 18,000 tracked objects, beside a table of the closest passes in the catalogue over the next 24 hours',
      width: 1600,
      height: 1000,
    },
  },
  {
    slug: 'hepatology-rag',
    name: 'Hepatology RAG Pipeline',
    subtitle: 'IBM internship project',
    year: '2026',
    kind: 'Retrieval · Clinical AI',
    blurb:
      'The retrieval layer of an offline decision-support tool for liver disease, built during my summer internship at IBM India Software Labs. The code and source material are not public.',
    role: 'Intern: retrieval pipeline and output verification',
    stack: ['Python', 'Sentence Transformers', 'bge-small-en-v1.5', 'Vector DB', 'Local LLM'],
    status: 'Internship work · code not public',
    summary: {
      problem:
        'A diagnostic report generated by a language model is only useful if every finding can be traced to a source. This tool also had to run fully offline.',
      approach:
        'Ground a locally run medical LLM in a curated hepatology knowledge base, then check its output against that base instead of trusting prompt instructions.',
      implementation:
        'PDF ingestion, recursive chunking with metadata, and 384-dimensional normalised embeddings from BAAI/bge-small-en-v1.5, stored in a vector database for semantic retrieval.',
      outcome:
        'A knowledge base of about 1,111 chunks of diagnostic patterns and reference material, plus a verification layer that flags fabricated tests and contradicted lab values.',
    },
    visual: {
      type: 'pipeline',
      steps: [
        { label: 'Ingest', detail: 'PDF textbooks & guidelines' },
        { label: 'Chunk', detail: 'Recursive, with metadata' },
        { label: 'Embed', detail: 'bge-small-en-v1.5 · 384-d' },
        { label: 'Retrieve', detail: 'Semantic search' },
        { label: 'Verify', detail: 'Flag untraceable findings' },
      ],
    },
  },
  {
    slug: 'echoscribe',
    name: 'EchoScribe',
    year: '2025',
    kind: 'Local speech pipeline',
    blurb:
      'A local HTTP service that turns an audio file into a time-stamped transcript and a summary. Every model runs on your machine, so recordings never leave it.',
    role: 'Solo: backend, model integration, frontend',
    stack: ['Python', 'FastAPI', 'faster-whisper', 'Transformers', 'FFmpeg'],
    repo: 'https://github.com/idevanshrai/EchoScribe',
    status: 'Prototype · no tests yet',
    summary: {
      problem:
        'Lecture and meeting recordings often hold things you don’t want to upload to a cloud transcription API.',
      approach:
        'Download the model weights once, then do all inference locally behind a small REST API that any frontend can call.',
      implementation:
        'FastAPI converts uploads to 16 kHz mono with FFmpeg, transcribes them with faster-whisper (Whisper small, int8, VAD filtering), and summarises with a BART model. Temp audio is deleted after each request.',
      outcome:
        'One /process call goes from an audio file to a transcript, segment timestamps and a summary, with no network calls at inference time.',
    },
    visual: {
      type: 'pipeline',
      steps: [
        { label: 'Upload', detail: 'mp3 · wav · m4a' },
        { label: 'Normalise', detail: 'FFmpeg → 16 kHz mono' },
        { label: 'Transcribe', detail: 'faster-whisper · int8 · VAD' },
        { label: 'Summarise', detail: 'BART, local weights' },
        { label: 'Respond', detail: 'Text + timed segments' },
      ],
    },
  },
  {
    slug: 'mcp-playground',
    name: 'MCP-Playground',
    subtitle: 'LeaveManager MCP server',
    year: '2026',
    kind: 'Model Context Protocol',
    blurb:
      'A small Model Context Protocol server that gives Claude Desktop typed tools for checking leave balances, applying for leave and reading history. A learning project about tool design, not an agent framework.',
    role: 'Solo',
    stack: ['Python', 'MCP SDK (FastMCP)', 'stdio'],
    repo: 'https://github.com/idevanshrai/mcp-playground',
    status: 'Small learning project · in-memory state',
    summary: {
      problem:
        'A model can understand “take the 15th and 16th off” but can’t act on it without tools it can discover and call reliably.',
      approach:
        'Build a stateful server for a familiar domain and let the function signatures be the contract the model reads.',
      implementation:
        'Three FastMCP tools and one resource template over stdio. Type hints and docstrings become the JSON schemas the client sees, and failures come back as structured results.',
      outcome:
        'I verified with an MCP client that tool discovery, calls and the error paths (unknown employee, insufficient balance) work end to end.',
    },
    visual: {
      type: 'pipeline',
      steps: [
        { label: 'Client', detail: 'Claude Desktop' },
        { label: 'Transport', detail: 'MCP over stdio' },
        { label: 'Discover', detail: '3 tools · 1 resource' },
        { label: 'Call', detail: 'Typed args → validation' },
        { label: 'State', detail: 'In-memory balances' },
      ],
    },
  },
];

/* ── Skills ────────────────────────────────────────────────────────────────
 * Grouped, with where each was actually used. Nothing listed that isn't backed
 * by a project, a role or coursework.
 */
export const SKILL_GROUPS: { group: string; items: string[]; evidence: string }[] = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript / JavaScript', 'C++', 'Java', 'SQL'],
    evidence: 'Python for most backend and ML work. C++ and Java from DSA and coursework. TypeScript for web frontends, including this site.',
  },
  {
    group: 'Applied AI',
    items: ['RAG pipelines', 'Sentence Transformers', 'Vector search', 'Hugging Face Transformers', 'faster-whisper', 'Model Context Protocol', 'PyTorch'],
    evidence: 'Hepatology retrieval at IBM, EchoScribe, MCP-Playground.',
  },
  {
    group: 'Backend & data',
    items: ['FastAPI', 'Flask', 'REST APIs', 'NumPy', 'SciPy', 'pytest'],
    evidence: 'The satellite screening API and its 93 tests. EchoScribe’s service.',
  },
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'three.js', 'Tailwind CSS', 'Web Workers'],
    evidence: 'This site, and the satellite project’s 3D globe.',
  },
  {
    group: 'Cloud & tools',
    items: ['Git', 'Linux', 'Google Cloud APIs', 'Cloudflare', 'Vercel', 'Firebase'],
    evidence: 'Centre for e-Governance internship, plus deploying my own projects.',
  },
];

/* ── Now ───────────────────────────────────────────────────────────────────
 * Used by the terminal and play mode. Update `updated` whenever you change it.
 * Lines starting with TODO only show in `npm run dev`.
 */
export const NOW = {
  updated: 'December 2026',
  items: [
    { k: 'Studying', v: 'Final year of B.Tech CS (AI) at VIT, plus a group capstone project.' },
    { k: 'Building', v: 'Catalogue-wide conjunction screening for the satellite project.' },
    { k: 'Tinkering', v: 'Small native macOS apps in SwiftUI after hours.' },
    { k: 'Reading', v: 'TODO: a book or paper you’re into right now.' },
  ],
};

/* ── Certificates ──────────────────────────────────────────────────────────
 * Put the file (PDF or image) in public/certificates/ and add a line here.
 */
export const CERTIFICATES: { title: string; issuer: string; date: string; file: string; thumb?: string; note?: string }[] = [
  {
    title: 'Summer Internship Program 2026',
    // wording taken from the certificate itself
    note: 'Completed the 8-week programme starting 6 July 2026. Recognised for contributions to the design and development of agentic AI solutions.',
    issuer: 'IBM India Software Labs',
    date: '2026',
    file: '/certificates/ibm-summer-internship-2026.pdf',
    thumb: '/certificates/ibm-summer-internship-2026.jpg',
  },
];

/* ── Book a call ───────────────────────────────────────────────────────────
 * Your Cal.com link, e.g. 'https://cal.com/devanshrai/20min'. Empty = hidden.
 */
export const CAL_LINK = '';

/* ── Skills (play mode's skill tree) ───────────────────────────────────────
 * Tier 1–5 is YOUR call — adjust honestly. `note` shows on hover.
 */
export const SKILLS: { name: string; tier: 1 | 2 | 3 | 4 | 5; note: string }[] = [
  { name: 'Python', tier: 4, note: 'Backends, ML, retrieval pipelines, MCP servers' },
  { name: 'C++', tier: 4, note: 'DSA, robotics firmware' },
  { name: 'Java', tier: 4, note: 'OOP, coursework, small CLI apps' },
  { name: 'RAG / retrieval', tier: 3, note: 'Hepatology knowledge base at IBM' },
  { name: 'FastAPI / Flask', tier: 3, note: 'EchoScribe, satellite screening API' },
  { name: 'TypeScript / React', tier: 3, note: 'Web apps and this site' },
  { name: 'Swift / SwiftUI', tier: 3, note: 'Small native macOS apps' },
  { name: 'Arduino / Robotics', tier: 4, note: 'Maze solvers, line followers, RoboRace' },
];

/** Drop TODO placeholder lines from what the live site shows. */
export const live = (s: string) => import.meta.env.DEV || !s.startsWith('TODO');
