import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('public', { recursive: true });
await Promise.all([copyFile('index.html', 'public/landing.html'), copyFile('logo.svg', 'public/logo.svg')]);

await import('./export-docs.mjs');
