#!/usr/bin/env node
// Full site build: one generator run per live state (pages under /<code>/),
// then the national pass (state picker home, shared pages, merged sitemap,
// sw.js, near-me centroids, prune). `npm run build` calls this.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { STATES } from '../js/data/states.js';

const GEN = fileURLToPath(new URL('./generate-pages.mjs', import.meta.url));
const run = (...args) => execFileSync(process.execPath, [GEN, ...args], { stdio: 'inherit' });
for (const s of STATES.filter(s => s.live)) run('--state', s.code);
run('--national');
