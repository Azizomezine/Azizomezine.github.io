// Prints the CV pages to public/ with a local Chrome. Run after editing src/content.js.
import { execFile } from 'node:child_process';
import { mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { build, preview } from 'vite';
import { fr, en } from '../src/content.js';

const run = promisify(execFile);
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const print = async (folder) => {
  const outDir = mkdtempSync(join(tmpdir(), 'cv-'));
  await build({ mode: 'cv', logLevel: 'error', build: { outDir, emptyOutDir: true } });
  const server = await preview({ build: { outDir }, preview: { port: 4199, strictPort: true } });
  // Async on purpose: the preview server runs in this process and must keep answering Chrome.
  await Promise.all([fr, en].map((t) => run(chrome, ['--headless', '--disable-gpu', `--user-data-dir=${join(outDir, 'profile-' + t.lang)}`, '--no-pdf-header-footer',
    `--print-to-pdf=${resolve(folder + t.cv)}`, `http://localhost:4199/cv/${t.lang}.html`], { timeout: 30000 })));
  await server.close();
};
// The public CV never carries the phone number. With PHONE set, a second pair for applications goes to ../cv/.
await print('public');
if (process.env.PHONE) {
  mkdirSync('../cv', { recursive: true });
  process.env.CV_PHONE = process.env.PHONE;
  await print('../cv');
}
process.exit(0);
