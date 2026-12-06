# AIS — Artificial Intelligence for Society

> To ensure that artificial general intelligence benefits all people of Iran.

Bilingual, responsive, mission-first founding-stage website. No backend or dependencies. The site describes intended directions, not an already registered or operational institution.

## Development
Run `python3 -m http.server 8000` and open http://localhost:8000.

## Deployment
Production: https://ais-society.vercel.app

Use the existing Vercel project `ais-society`, Settings → Git, and connect this repository (main branch, Other framework, root directory ./). Do not create a duplicate project.

## Verification
Offline Chromium checks previously passed at 320, 390, 768 and 1440 px for English/Persian, RTL, light/dark, navigation and overflow. Live browser verification remains outstanding. The included GitHub Actions workflow checks the local site and the daily production mission check is configured separately. No credentials are required.
