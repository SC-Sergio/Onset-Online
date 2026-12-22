/**
 * Genera los iconos (public/icons) y las imágenes para compartir (public/img/compartir-*.jpg)
 * a partir de hub-naranja.svg y de las ilustraciones, con Playwright.
 * Uso: npm run brand   (PW_CHANNEL=msedge usa el Edge del sistema)
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';
import { textos } from '../src/i18n/textos.ts';

const path = (p: string) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const href = (p: string) => pathToFileURL(path(p)).href;
const svg = await readFile(path('public/icons/hub-naranja.svg'), 'utf8');
const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
const page = await browser.newPage();

async function icon(size: number, padding: number, background: string) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0;background:${background}}svg{display:block;padding:${padding}px;box-sizing:border-box;width:${size}px;height:${size}px}</style>${svg}`);
  return page.screenshot({ omitBackground: background === 'transparent' });
}
for (const size of [180, 192, 512]) await writeFile(path(`public/icons/hub-naranja-${size}.png`), await icon(size, Math.round(size * 0.15), '#120c0b'));

// ICO con PNG de 16, 32 y 48 px.
const sizes = [16, 32, 48];
const pngs: Buffer[] = [];
for (const s of sizes) pngs.push(await icon(s, 0, 'transparent'));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const at = 6 + 16 * i;
  head.writeUInt8(s, at);
  head.writeUInt8(s, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(pngs[i]!.length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += pngs[i]!.length;
});
await writeFile(path('public/icons/hub-naranja.ico'), Buffer.concat([head, ...pngs]));

const tmp = path('.compartir.html');
await page.setViewportSize({ width: 1200, height: 630 });
for (const lang of ['es', 'en'] as const) {
  const slices = ['zombie-panic', 'pvz', 'bomberman', 'biker-mice'].map((id, i) => `<i style="left:${470 + i * 183}px;background-image:url('${href(`public/img/${id}-960.webp`)}')"></i>`).join('');
  await writeFile(tmp, `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:G;src:url(${href('node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')});font-weight:300 700}
body{margin:0;width:1200px;height:630px;overflow:hidden;background:#120c0b;color:#fff4ea;font:700 30px G;letter-spacing:-.02em}
i{position:absolute;top:0;width:300px;height:630px;background-size:cover;background-position:46% 50%;clip-path:polygon(125px 0,100% 0,calc(100% - 125px) 100%,0 100%)}
b{position:absolute;left:64px;top:54px;display:flex;align-items:center;gap:16px}svg{width:54px}
h1{position:absolute;left:64px;top:235px;width:470px;margin:0;font-size:76px;line-height:.93;letter-spacing:-.05em}</style>
${slices}<b>${svg}Retro Online Hub</b><h1>${textos[lang].h1}</h1>`);
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path(`public/img/compartir-${lang}.jpg`), type: 'jpeg', quality: 84 });
}
await rm(tmp);
await browser.close();
