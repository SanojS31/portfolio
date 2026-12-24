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
    "A document Q&A app that refuses to guess. Hybrid search finds the passage, every answer carries a quote the server checks word for word, and a click opens the PDF at that quote.",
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
      { type: "step", text: "→ upsert   qdrant · dense + bm25 · scoped to user" },
      { type: "ok", text: "✓ status   INDEXED" },
    ],
  },
  {
    id: "retrieval",
    label: "Retrieval",
    title: "Meaning and exact words, fused",
    desc: "Qdrant searches the document two ways: by meaning with Gemini embeddings, and by exact words with BM25. Reciprocal rank fusion merges both lists and keeps the best 5.",
    bullets: [
      "Codes like VLV-103 match as whole terms",
      "Top 20 from each search, merged by rank fusion",
      "Follow-up questions rewritten before searching",
    ],
    log: [
      { type: "cmd", text: '$ ask "Lead times of VLV-103 and PTA-101?"' },
      { type: "step", text: "→ dense    top 20 · gemini-embedding-001" },
      { type: "step", text: '→ bm25     top 20 · "vlv-103" "pta-101"' },
      { type: "step", text: "→ fuse     reciprocal rank fusion · keep 5" },
      { type: "step", text: "→ load     chunk text from mongodb" },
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
    id: "evaluation",
    label: "Evaluation",
    title: "Measured, not assumed",
    desc: "78 questions over four documents score every change before it ships: was the evidence retrieved, and was the answer right?",
    bullets: [
      "Exact codes, paraphrases, multi-part and unanswerable questions",
      "Hybrid search: all evidence in the top 5 rose from 96% to 99%",
      "Caught a bug that hid correct answers, now fixed",
    ],
    log: [
      { type: "cmd", text: "$ pnpm eval --hybrid" },
      { type: "step", text: "→ corpus   4 documents · 105 chunks · 78 questions" },
      { type: "step", text: "→ dense    hit@1 82% · all evidence in top 5: 96%" },
      { type: "step", text: "→ hybrid   hit@1 85% · all evidence in top 5: 99%" },
      { type: "ok", text: "✓ answers  96% correct · every unanswerable declined" },
    ],
  },
];
