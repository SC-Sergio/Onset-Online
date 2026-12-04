/**
 * Verificación ligera: busca patrones de secretos en archivos versionados y en dist/.
 * Falla (exit 1) si encuentra tokens de GitHub, claves privadas o similares.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const SKIP = new Set(['node_modules', '.git', '.astro', 'test-results', 'playwright-report', '.cache']);
const PATTERNS: [string, RegExp][] = [
  ['GitHub token', /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b/],
  ['GitHub fine-grained token', /\bgithub_pat_[A-Za-z0-9_]{40,}\b/],
  ['Private key', /-----BEGIN (RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/],
  ['AWS key', /\bAKIA[0-9A-Z]{16}\b/],
  ['Slack token', /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/],
];
const TEXT = /\.(astro|ts|tsx|js|mjs|cjs|json|md|yml|yaml|html|css|svg|txt|xml|bat|webmanifest)$/i;

async function walk(dir: string, out: string[] = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (TEXT.test(e.name) && (await stat(p)).size < 2_000_000) out.push(p);
  }
  return out;
}

const files = await walk(root);
let hits = 0;
for (const f of files) {
  const text = await readFile(f, 'utf8');
  for (const [name, re] of PATTERNS) {
    if (re.test(text)) {
      hits++;
      console.error(`✖ ${name} pattern in ${relative(root, f)}`);
    }
  }
}
if (hits) {
  console.error(`Secret check failed: ${hits} finding(s).`);
  process.exit(1);
}
console.log(`Secret check passed (${files.length} files scanned).`);
