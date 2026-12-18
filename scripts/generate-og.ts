/**
 * Genera imágenes Open Graph (1200×630), favicons PNG y el logotipo horizontal PNG
 * renderizando HTML/SVG propios con Playwright (Chromium). Requiere:
 *   npx playwright install chromium
 * Uso: node scripts/generate-og.ts
 */
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';
import { games } from '../src/data/games.ts';

const root = new URL('../', import.meta.url);
const pub = (p: string) => fileURLToPath(new URL(`public/${p}`, root));
const fileUrl = (p: string) => pathToFileURL(fileURLToPath(new URL(p, root))).href;
const font = (w: number) => fileUrl(`node_modules/@fontsource/chakra-petch/files/chakra-petch-latin-${w}-normal.woff2`);
const inter = fileUrl('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');

const ISO = `<svg viewBox="0 0 64 64" width="100%" height="100%"><defs><linearGradient id="ohe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb25b"/><stop offset=".55" stop-color="#ff6a3d"/><stop offset="1" stop-color="#e2366b"/></linearGradient><linearGradient id="ohc" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#4f7bff"/><stop offset="1" stop-color="#43d9c5"/></linearGradient></defs><path d="M32 11 L50.2 21.5 L50.2 42.5 L32 53 L13.8 42.5 L13.8 21.5 Z" fill="none" stroke="url(#ohe)" stroke-width="4" stroke-linejoin="round"/><ellipse cx="32" cy="32" rx="22.5" ry="8" fill="none" stroke="url(#ohc)" stroke-width="1.75" transform="rotate(-28 32 32)"/><path d="M28.4 25.1 L40 32 L28.4 38.9 Z" fill="url(#ohe)" stroke="url(#ohe)" stroke-width="2.25" stroke-linejoin="round"/><circle cx="51.9" cy="21.6" r="2.5" fill="#43d9c5"/><circle cx="12.1" cy="42.5" r="1.9" fill="#4f7bff"/></svg>`;

const css = `
@font-face{font-family:CP;src:url(${font(700)});font-weight:700}
@font-face{font-family:CP;src:url(${font(500)});font-weight:500}
@font-face{font-family:IN;src:url(${inter});font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:#05070d;color:#eef1f8;font-family:IN}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,7,13,.96) 0%,rgba(5,7,13,.78) 45%,rgba(5,7,13,.15) 100%),linear-gradient(0deg,rgba(5,7,13,.9),transparent 50%)}
.c{position:absolute;left:72px;top:64px;bottom:64px;width:760px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px;font-family:CP;font-weight:700;font-size:30px;letter-spacing:.14em}
.brand i{width:56px;height:56px;display:block}.g{background:linear-gradient(100deg,#ffb25b,#ff6a3d 50%,#e2366b);-webkit-background-clip:text;color:transparent;font-weight:500}
h1{font-family:CP;font-weight:700;font-size:84px;line-height:.98;letter-spacing:-.01em}
p{font-size:28px;color:#c9d1e3;line-height:1.35;margin-top:22px;max-width:700px}
.tag{display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:12px;font-family:CP;font-weight:700;font-size:20px;letter-spacing:.1em;text-transform:uppercase;border:2px solid var(--a);color:var(--a);background:rgba(5,7,13,.7)}
.bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,var(--a),var(--b))}
`;

function page(opts: { title: string; text: string; art: string; tag: string; a: string; b: string }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="--a:${opts.a};--b:${opts.b}">
<div class="bg" style="background-image:url('${fileUrl(`public/art/${opts.art}`)}')"></div><div class="shade"></div>
<div class="c"><div class="brand"><i>${ISO}</i><span>RETRO ONLINE <span class="g">HUB</span></span></div>
<div><span class="tag">${opts.tag}</span><h1 style="margin-top:24px">${opts.title}</h1><p>${opts.text}</p></div></div><div class="bar"></div></body></html>`;
}

async function main() {
  await mkdir(pub('og'), { recursive: true });
  const tmp = fileURLToPath(new URL('.cache/og/', root));
  await mkdir(tmp, { recursive: true });
  const browser = await chromium.launch(process.env.OG_CHANNEL ? { channel: process.env.OG_CHANNEL } : {});
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 } });
  const p = await ctx.newPage();
  const shots: { name: string; html: string }[] = [
    {
      name: 'default.png',
      html: page({ title: 'Tus clásicos online,<br><span class="g">en un solo hub.</span>', text: 'Launcher gratuito para Windows: instala, actualiza y juega online con tus amigos.', art: 'zombie-panic-key.svg', tag: 'Launcher gratuito', a: '#ff8a4c', b: '#4f7bff' }),
    },
    ...games.map((g) => ({
      name: `${g.slug}.png`,
      html: page({ title: g.name, text: g.tagline.es, art: g.art.key, tag: g.original.title, a: g.theme.accent, b: g.theme.accent2 }),
    })),
  ];
  for (const s of shots) {
    const f = `${tmp}${s.name}.html`;
    await writeFile(f, s.html, 'utf8');
    await p.goto(pathToFileURL(f).href, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    await p.screenshot({ path: pub(`og/${s.name}`), type: 'png' });
    console.log('og/', s.name);
  }
  // Iconos
  const icon = async (size: number, out: string, pad = 0.14) => {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<body style="margin:0;width:${size}px;height:${size}px;background:#070a12;display:grid;place-items:center"><div style="width:${size * (1 - pad * 2)}px;height:${size * (1 - pad * 2)}px">${ISO}</div></body>`);
    await p.screenshot({ path: pub(out), omitBackground: false });
    console.log(out);
  };
  await icon(32, 'favicon-32.png', 0.04);
  await icon(180, 'apple-touch-icon.png');
  await icon(192, 'icon-192.png');
  await icon(512, 'icon-512.png');
  // Logo horizontal PNG
  await p.setViewportSize({ width: 1080, height: 240 });
  await writeFile(`${tmp}logo.html`, `<!doctype html><style>${css}body{width:1080px;height:240px;display:flex;align-items:center;justify-content:center;background:#070a12}.brand{font-size:72px;gap:34px}.brand i{width:132px;height:132px}</style><div class="brand"><i>${ISO}</i><span>RETRO ONLINE <span class="g">HUB</span></span></div>`);
  await p.goto(pathToFileURL(`${tmp}logo.html`).href);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: pub('brand/logo-horizontal.png') });
  console.log('brand/logo-horizontal.png');
  await browser.close();
  await rm(tmp, { recursive: true, force: true });
}
main();
