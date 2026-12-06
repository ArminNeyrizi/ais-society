# AIS — Artificial Intelligence for Society

> To ensure that artificial general intelligence benefits all people of Iran.

Mission-first bilingual homepage and Persian RTL documentation portal using Next.js and Fumadocs. The proposed strategy is not a claim of legal registration or operational capabilities.

## Development

Requires Node.js 22+. Run `npm install` and `npm run dev`. Homepage: /; documentation: /docs.

The original homepage and brand mark remain in index.html and logo.svg; the preparation script copies them into public/ for Next.js. The homepage retains its language/theme behavior.

Documentation content lives in content/docs/*.mdx, with sidebar order in meta.json. Architecture diagrams are in components/diagrams.tsx. Do not copy confidential product information into this public repository.

## Verification

Run `npm run build` then `npm start`; CI also exercises the original homepage and the built docs. The production site is linked to the existing Vercel project: https://ais-society.vercel.app. Deployment settings are declared in vercel.json.
