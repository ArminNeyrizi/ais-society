# AIS — Artificial Intelligence for Society

> To ensure that artificial general intelligence benefits all people of Iran.

Mission-first bilingual homepage and Persian RTL documentation portal using Next.js and Fumadocs. The proposed strategy is not a claim of legal registration or operational capabilities.

## Development

Requires Node.js 22+. Run `npm install` and `npm run dev`. Homepage: /; research programs: /research; public AGI initiative and funding roadmap: /agi; Physical AI initiative: /physical-ai; Agentic AI: /agentic-ai; AI for Science: /ai-for-science; AI Infrastructure: /infrastructure; documentation: /docs. The three latter program pages share app/research/research-program.tsx and program-data.ts. New public research programs should be registered in app/research/research-hub.tsx.

The original homepage and brand mark remain in index.html and logo.svg; the preparation script copies them into public/ for Next.js. The homepage retains its language/theme behavior.

Documentation content lives in content/docs/*.mdx, with sidebar order in meta.json. Architecture diagrams are in components/diagrams.tsx. Do not copy confidential product information into this public repository.

## Blog

The bilingual blog lives at /blog; the first article is /blog/markov-chains. Its article copy and references live in app/blog/posts.ts and the interactive experiment in app/blog/markov-lab.tsx. Add future articles with distinct routes, metadata, source links, and a listing entry. Extend the responsive browser checks for each published route. YouTube videos load only when the reader presses play, with a direct source link as fallback.

## Bidirectional text

Use the shared BidiText component for independently aligned text blocks and BidiRuns for isolated Latin terms inside Persian prose. MDX uses the same content-aware direction rules. Use logical CSS properties; do not force text-align:right on language-neutral components. See /docs/visual-identity for the visual standard. Run npm run test:bidi to check direction regressions; with the built site running, run python3 tests/responsive_bidi.py to verify all routes at 320, 390, 768, and 1440 pixels. Browser QA runs in CI.

## Verification

Run `npm run build` then `npm start`; CI also exercises the original homepage and the built docs. The production site is linked to the existing Vercel project: https://ais-society.vercel.app. Deployment settings are declared in vercel.json.

## Documentation integration

The Fumadocs source is exported automatically during each build to /llms.txt, /llms-full.txt and /docs/*.md (root: /docs.md). The publisher proof at /.well-known/unipedia-docs.txt authorizes the scoped Unipedia pilot; it is a public ownership challenge, not a credential. Custom AIS MDX diagrams are represented as equivalent text in the Markdown export. Do not edit generated files; edit content/docs instead.
