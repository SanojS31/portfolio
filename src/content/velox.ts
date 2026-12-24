export type LogLine = {
  type: "cmd" | "step" | "ok" | "bad";
  text: string;
};

export type VeloxTab = {
  id: string;
  label: string;
  title: string;
  desc: string;
  bullets: string[];
  log: LogLine[];
};

export const velox = {
  label: "01 / Featured project",
  // The gold full stop is added by the heading component.
  heading: "Inside Velox",
  intro:
    "A document Q&A app that refuses to guess. Every answer carries a quote the server checks word for word; click it and the PDF opens at the passage.",
  liveText: "Try the live demo ↗",
  repoText: "View the code on GitHub ↗",
  demoLogin: "Demo login: demo@velox.app · Velox@12345",
  video: {
    src: "/velox-demo.mp4",
    poster: "/velox-poster.webp",
    label: "Velox demo: asking a question and opening a verified citation",
    caption: "DEMO · ask, stream, click the citation, see the page",
  },
  logTitle: "velox · live log",
};

export const veloxTabs: VeloxTab[] = [
  {
    id: "ingestion",
    label: "Ingestion",
    title: "Upload once, index safely",
    desc: "Uploads return at once. A BullMQ worker parses, chunks and embeds the file in the background.",
    bullets: [
      "Page-aware PDF parsing with headings and page spans",
      "800-token chunks with 120 tokens of overlap",
      "Idempotent jobs that retry with backoff",
    ],
    log: [
      { type: "cmd", text: "$ queue ingest attention.pdf" },
      { type: "step", text: "→ parse    unpdf · headings · page spans" },
      { type: "step", text: "→ chunk    800 tokens · 120 overlap" },
      { type: "step", text: "→ embed    gemini-embedding-001 · 768-d · batch 16" },
      { type: "step", text: "→ upsert   qdrant · cosine · scoped to user" },
      { type: "ok", text: "✓ status   INDEXED" },
    ],
  },
  {
    id: "retrieval",
    label: "Retrieval",
    title: "Only the 5 chunks that matter",
    desc: "The question is embedded and matched against this user's document in Qdrant, then sent to Gemini as numbered sources.",
    bullets: [
      "Separate query and document embeddings",
      "Top 5 by cosine similarity, filtered by user and version",
      "Prompt treats sources as untrusted data",
    ],
    log: [
      { type: "cmd", text: '$ ask "Why sinusoidal positional encoding?"' },
      { type: "step", text: "→ embed    task: RETRIEVAL_QUERY" },
      { type: "step", text: "→ search   top 5 · user + document + version" },
      { type: "step", text: "→ load     chunk text from mongodb" },
      { type: "step", text: "→ prompt   [1] p.6 · 3.5 Positional Encoding …" },
      { type: "ok", text: "✓ stream   gemini-3.5-flash-lite" },
    ],
  },
  {
    id: "citation-check",
    label: "Citation check",
    title: "A quote, or no answer",
    desc: "Every claim must quote its source. The server checks each quote against the chunk while the answer streams.",
    bullets: [
      "Quotes normalised for curly quotes, dashes and spaces",
      "A quote that is not in the source is dropped",
      'Nothing verified: "I couldn\'t find a reliable answer"',
    ],
    log: [
      { type: "cmd", text: '← model    [[1|"allow the model to extrapolate…"]]' },
      { type: "step", text: "→ match    substring of chunk 1" },
      { type: "ok", text: "✓ verified page 6" },
      { type: "cmd", text: '← model    [[2|"a sentence the source never says"]]' },
      { type: "bad", text: "✗ dropped  not found in source" },
    ],
  },
  {
    id: "streaming",
    label: "Streaming",
    title: "Words as they are written",
    desc: "Server-Sent Events carry text, citations and control events to the browser, read with fetch and a stream reader.",
    bullets: [
      "Events: chunk, citation, replace, error, done",
      "POST with CSRF header, so fetch instead of EventSource",
      "Users can stop an answer mid-stream",
    ],
    log: [
      { type: "cmd", text: 'event: chunk     {"text":"They picked…"}' },
      { type: "cmd", text: 'event: citation  {"n":1,"page":6}' },
      { type: "cmd", text: 'event: chunk     {"text":" sequences longer…"}' },
      { type: "ok", text: 'event: done      {"citations":1}' },
    ],
  },
];
