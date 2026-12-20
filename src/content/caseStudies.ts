/**
 * Case-study pages (/work/<slug>). Written from each project's source code,
 * not just its README. Structure: Problem → Approach → Implementation → Outcome,
 * then an honest list of limits. Anything starting with "TODO" shows only in `npm run dev`.
 */
export interface CaseStudy {
  slug: string;
  tagline: string;
  timeline: string;
  /** shown above the problem, e.g. for confidentiality */
  note?: string;
  problem: string[];
  approach: { title: string; body: string }[];
  implementation: { title: string; body: string; code?: string }[];
  outcome: string[];
  limits: string[];
  /** screenshots in public/work/<slug>/ */
  shots: { src: string; caption: string; width: number; height: number }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'satellite-collision-predictor',
    tagline: 'Conjunction screening on public orbital data, with the accuracy limits stated up front.',
    timeline: 'Sep 2025; rebuilt Dec 2026',
    problem: [
      'CelesTrak publishes Two-Line Element sets (TLEs) for every tracked active satellite, so anyone can ask when two objects will pass closest. The hard part is answering correctly.',
      'Two objects in low Earth orbit can close at up to ~15 km/s. My first version sampled positions every 5 minutes, which leaves up to ~4,500 km of relative motion between samples. The true closest approach almost always fell between samples, so the reported miss distance was far too large.',
      'The second problem is honesty. TLEs carry no covariance, so a real probability of collision can’t be computed from them. A tool that prints one anyway is misleading.',
    ],
    approach: [
      {
        title: 'Coarse scan, then refine every candidate',
        body: 'Propagate both objects every 60 s, treat every local minimum of distance as a candidate (not just the smallest sample), and refine each with a bounded Brent search over ±60 s. Because the search is bounded it can’t jump to a different encounter, and a guard makes sure the result is never worse than the sample.',
      },
      {
        title: 'Prune before propagating',
        body: 'For one-against-all screening, two orbits can only meet if their perigee–apogee shells overlap, so pairs more than 50 km apart radially are dropped first. The remaining candidates are refined in order of a lower bound (separation can’t change faster than relative speed), stopping once no candidate can enter the top N.',
      },
      {
        title: 'A spatial index for the whole catalogue',
        body: 'All-against-all is ~1.7×10⁸ pairs for the current catalogue. Instead of looping over pairs, every 20 s step queries a k-d tree for pairs within a search radius S = T + v_max·step/2. That radius guarantees any encounter with a true miss under T appears in at least one query.',
      },
      {
        title: 'Report what the data supports',
        body: 'Results come as miss-distance bands (under 1 km, 1–5 km, 5–25 km, beyond), with each TLE’s age. For probability, the backend computes only an upper bound: the largest Pc any spherical Gaussian uncertainty could give, which tends to R²/(e·d²) (Alfano 2005).',
      },
    ],
    implementation: [
      {
        title: 'Backend',
        body: 'Flask app factory with nine JSON endpoints (/predict, /screen, /traffic, /density, /tles and others). Propagation uses the sgp4 package’s vectorised Satrec.sgp4_array and SatrecArray, one C call per object or batch. Catalogue-wide screening runs in a separate process because the SGP4 C code holds Python’s GIL.',
        code: `backend/
  predictor.py   # coarse scan + bounded Brent refinement
  screening.py   # one-vs-all: shell filter, branch and bound
  traffic.py     # all-vs-all: k-d tree over 20 s steps
  encounter.py   # RIC frame, B-plane, Pc upper bound
  risk.py        # miss-distance bands, TLE age notes
  tle_store.py   # CelesTrak cache, 6 h refresh, ETag
  tests/         # 93 tests on fixed real TLEs`,
      },
      {
        title: 'Data',
        body: 'TLEs for CelesTrak’s active group plus the three largest debris clouds (Cosmos 2251, Fengyun-1C, Iridium 33), cached on disk, refreshed every 6 hours and served to the browser with an ETag. Forced refresh is token-protected and rate-limited.',
      },
      {
        title: 'Frontend',
        body: 'Plain ES modules with three.js. About 15,000 objects are drawn in one draw call and propagated in a Web Worker with satellite.js, which uses the same Vallado SGP4 as the backend. The browser positions are only for drawing; every number in the UI comes from the API. Encounter view shows the relative track in the RIC frame and a 2D encounter-plane plot.',
      },
      {
        title: 'Tests',
        body: 'pytest against a fixed set of real TLEs and fixed start times, so runs need no network and are reproducible. They include a brute-force all-pairs check of the k-d tree screening, plus a benchmark script comparing the old 5-minute method, the coarse scan, the refined result and a 1-second brute-force scan.',
      },
    ],
    outcome: [
      'All 93 tests pass on a fresh clone (checked 20 Dec 2026).',
      'In one local run, catalogue-wide screening covered 18,433 objects over 24 hours. In about 43 s it checked 55.8 million nearby pairs out of 170 million possible, and excluded 91 co-located pairs (docked or formation flying).',
      'The screenshots are from that run. The top pass, FLOCK 4G-10 against STARLINK-36587, was predicted at 39 m at 14.99 km/s. As the tool says itself, that is well inside TLE error, so it’s a flag for better data, not a collision warning.',
    ],
    limits: [
      'Public TLEs propagated with SGP4 are good to about a kilometre at epoch and get worse by a few km per day, so miss distances are screening estimates.',
      'No covariance means no true probability of collision, only the stated upper bound.',
      'The catalogue covers active satellites plus three debris clouds. Most rocket bodies and inactive objects aren’t loaded.',
      'The co-location filter in one-against-all screening only excludes identical element sets. A vehicle docked to the ISS with its own TLE (e.g. a Progress) still appears as a near-zero “very close” pass.',
      'Not deployed: there is no public live demo yet.',
    ],
    shots: [
      { src: '/work/satellite/pair.webp', caption: 'Pair analysis: miss distance, band, relative speed, TCA', width: 1600, height: 1000 },
      { src: '/work/satellite/encounter.webp', caption: 'Encounter view: relative track in the RIC frame at TCA', width: 1600, height: 1000 },
    ],
  },
  {
    slug: 'hepatology-rag',
    tagline: 'Retrieval and output checks for an offline clinical decision-support tool.',
    timeline: 'Jul – Sep 2026 · IBM India Software Labs',
    note: 'Built during my 8-week summer internship at IBM India Software Labs. The code, source documents and internal architecture are not public, so this page describes only my part, at the level of detail on my résumé. It is not an IBM product or release.',
    problem: [
      'The tool generates diagnostic reports for liver disease with a locally run open-source medical LLM. It has to run offline, so hosted model APIs are ruled out.',
      'A generated report is only useful if each finding can be traced to a reference. Language models will confidently cite tests that were never ordered, or lab values that contradict the input.',
    ],
    approach: [
      {
        title: 'Ground the model in a curated knowledge base',
        body: 'Retrieval-augmented generation over hepatology textbooks and guidelines: diagnostic patterns and reference information, retrieved by meaning rather than keywords.',
      },
      {
        title: 'Check the output, don’t just instruct the model',
        body: 'Prompt instructions alone did not stop the model from inventing findings. So the output is checked after generation: anything that can’t be traced, or that contradicts the input, gets flagged.',
      },
    ],
    implementation: [
      {
        title: 'Ingestion and chunking',
        body: 'PDF ingestion and document processing, then recursive chunking that keeps metadata with each chunk so a retrieved passage can be traced back to where it came from.',
      },
      {
        title: 'Embeddings',
        body: 'Sentence Transformers with BAAI/bge-small-en-v1.5: 384-dimensional embeddings, normalised so that cosine similarity reduces to a dot product. It’s a small model that runs comfortably on local hardware.',
      },
      {
        title: 'Retrieval',
        body: 'Embeddings stored in a vector database and queried with semantic search to assemble context for the local LLM.',
      },
      {
        title: 'Verification layer',
        body: 'Flags fabricated tests, contradicted lab values and untraceable findings in the model’s output.',
      },
    ],
    outcome: [
      'A hepatology knowledge base of about 1,111 chunks feeding the retrieval step.',
      'The verification layer caught failure modes that prompt instructions alone did not prevent.',
      'Recognised on the internship certificate for contributions to the design and development of agentic AI solutions.',
    ],
    limits: [
      'No public code or demo, by design.',
      'I can talk through the design decisions in an interview, within what the internship allows me to share.',
    ],
    shots: [],
  },
  {
    slug: 'echoscribe',
    tagline: 'Audio in, transcript and summary out, without the audio leaving the machine.',
    timeline: 'Aug 2025',
    problem: [
      'Recordings of lectures, interviews and meetings often contain things you don’t want to send to a cloud transcription service.',
      'Open speech and summarisation models are good enough to run locally now. The work is in packaging them so they’re usable.',
    ],
    approach: [
      {
        title: 'Local by construction',
        body: 'A setup script downloads model weights from Hugging Face once. After that, the service only loads weights from disk, so inference makes no network calls.',
      },
      {
        title: 'An API first, UI second',
        body: 'A small REST service (/transcribe, /summarize, /process) that a CLI client, the bundled web page or any other frontend can call.',
      },
    ],
    implementation: [
      {
        title: 'Audio normalisation',
        body: 'Uploads in any FFmpeg-readable format are converted with pydub to 16 kHz mono WAV, the input Whisper expects.',
      },
      {
        title: 'Transcription',
        body: 'faster-whisper (the CTranslate2 port of Whisper) with the small model, int8 quantisation, voice-activity filtering to skip silence, and greedy decoding (beam size 1) for speed. Output is the full transcript plus start/end timestamps per segment.',
      },
      {
        title: 'Summarisation',
        body: 'A BART summarisation model through Hugging Face transformers, on Apple’s MPS backend when available. Output length scales with the input so very short transcripts don’t crash the model.',
      },
      {
        title: 'Service details',
        body: 'Models load lazily on the first request and stay in memory. Temporary audio files are deleted after each request. A vanilla JS page handles drag-and-drop upload, results, copy and download.',
        code: `POST /process   audio file → { transcript, summary, segments[] }
POST /transcribe audio file → { transcript, segments[] }
POST /summarize  { text }   → { summary }`,
      },
    ],
    outcome: [
      'A single /process call turns an audio file into a transcript, timestamped segments and a summary, entirely on the local machine.',
    ],
    limits: [
      'No automated tests yet.',
      'BART reads at most ~1,024 tokens, so longer transcripts aren’t summarised properly. Chunked, map-reduce summarisation is the next step.',
      'Upload only: no live microphone capture, no speaker diarisation, no saved history.',
      'The model setup needs tidying: the download script and the summariser loader don’t yet point at the same model.',
    ],
    shots: [],
  },
  {
    slug: 'mcp-playground',
    tagline: 'A small MCP server, built to learn how models discover and call tools.',
    timeline: 'Jan 2026',
    problem: [
      'A language model can understand “take the 15th and 16th off” but can’t act on it without tools. The Model Context Protocol is the standard way to hand those tools to a client like Claude Desktop.',
      'I wanted to learn MCP from the server side, especially what makes a tool easy for a model to use correctly. Leave management is a domain where the right answer is obvious.',
    ],
    approach: [
      {
        title: 'The signature is the contract',
        body: 'With FastMCP, a tool’s Python type hints and docstring become the JSON schema and description the client sees. So naming, argument types and docstrings are part of the API design, not decoration.',
      },
      {
        title: 'Stateful, but simple',
        body: 'Balances and history live in memory, so each call has visible consequences (applying leave lowers the balance) without database setup getting in the way.',
      },
    ],
    implementation: [
      {
        title: 'Tools and resources',
        body: 'Three tools: get_leave_balance, apply_leave (takes a list of specific dates) and get_leave_history. Plus one templated resource, greeting://{name}. Served over stdio, the transport Claude Desktop uses for local servers.',
        code: `@mcp.tool()
def apply_leave(employee_id: str, leave_dates: List[str]) -> Dict:
    """Apply leave for specific dates."""`,
      },
      {
        title: 'Errors as results',
        body: 'An unknown employee or an insufficient balance comes back as a structured result the model can explain to the user (status: rejected, with available and requested days), not as an exception.',
      },
    ],
    outcome: [
      'Checked on 20 Dec 2026 with an MCP client: the server reports three tools and one resource template, apply_leave updates state, and both error paths return structured responses.',
      'It also installs into Claude Desktop with the MCP CLI (uv run mcp install main.py).',
    ],
    limits: [
      'Deliberately small: one file, ~130 lines, two hard-coded employees.',
      'State resets on restart. No persistence, auth, or date validation (malformed or duplicate dates are accepted).',
      'No tests. The mcp dependency isn’t declared in pyproject.toml.',
      'It is a single MCP server, not an agent. Planning and tool choice happen in the client (Claude).',
    ],
    shots: [],
  },
];

export const caseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
