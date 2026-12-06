# AIS — Artificial Intelligence for Society

> To ensure that artificial general intelligence benefits all people of Iran.

Bilingual, responsive, mission-first founding-stage website. No backend or dependencies. The site describes intended directions, not an already registered or operational institution.

## Development
Run `python3 -m http.server 8000` and open http://localhost:8000.

## Deployment
Production: https://ais-society.vercel.app

This repository is linked to the existing Vercel project `ais-society` (GitHub integration). The intended production branch is `main`, with the Other framework preset and root directory `./`. Maintain the existing project and production domain; use preview deployments for feature branches.

## Verification
Offline Chromium checks previously passed at 320, 390, 768 and 1440 px for English/Persian, RTL, light/dark, navigation and overflow. Live browser verification remains outstanding. The GitHub Actions browser-check workflow passed after pinning its runner to Ubuntu 24.04. It checks the local site and the daily production mission check is configured separately. No credentials are required.
