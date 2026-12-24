// Mirror the production build (dist/) into docs/ so the repository carries a
// ready-to-serve static snapshot — useful when Pages falls back to a branch
// directory, or when syncing the site by hand.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const docs = join(root, 'docs');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('[sync-docs] dist/index.html not found — run `npm run build` first.');
  process.exit(1);
}

rmSync(docs, { recursive: true, force: true });
mkdirSync(docs, { recursive: true });
cpSync(dist, docs, { recursive: true });

// GitHub Pages' legacy branch mode runs Jekyll unless this marker is present.
writeFileSync(join(docs, '.nojekyll'), '');

const count = (dir) => readdirSync(dir, { withFileTypes: true })
  .reduce((n, e) => n + (e.isDirectory() ? count(join(dir, e.name)) : 1), 0);

console.log(`[sync-docs] dist -> docs (${count(docs)} files)`);
