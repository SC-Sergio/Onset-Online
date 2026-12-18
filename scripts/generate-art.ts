/**
 * Genera el arte conceptual ORIGINAL de Onset Online como SVG procedurales.
 * No usa logotipos, personajes, capturas ni recursos de los juegos originales.
 *
 * Uso: node scripts/generate-art.ts   → escribe en public/art/ y public/brand/
 * Licencia del arte resultante: ver docs/ASSET_LICENSES.md
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const ART = fileURLToPath(new URL('../public/art/', import.meta.url));
const BRAND = fileURLToPath(new URL('../public/brand/', import.meta.url));
const PUB = fileURLToPath(new URL('../public/', import.meta.url));

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => Math.round(n * 10) / 10;
const W = 1600;
const H = 900;

function svg(w: number, h: number, body: string, label: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">\n${body}\n</svg>\n`;
}

function vignette(id = 'vig', strength = 0.75) {
  return {
    def: `<radialGradient id="${id}" cx="50%" cy="45%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="${strength}"/></radialGradient>`,
    use: `<rect width="100%" height="100%" fill="url(#${id})"/>`,
  };
}

function stars(r: () => number, n: number, maxY: number, color = '#fff') {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = r() * W;
    const y = r() * maxY;
    const rad = r() < 0.08 ? 1.8 : 0.6 + r() * 0.9;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="${color}" opacity="${f(0.25 + r() * 0.6)}"/>`;
  }
  return s;
}

/* ═════════════════════════ PLANTS VS. ZOMBIES ONLINE ═════════════════════════ */
function pvzKey() {
  const r = rng(11);
  const v = vignette();
  const vpx = 800,
    vpy = 250,
    hor = 410;
  const rows = 5,
    cols = 11;
  const ys: number[] = [];
  for (let k = 0; k <= rows; k++) ys.push(hor + (H - hor) * Math.pow(k / rows, 1.45));
  const xb = (c: number) => -700 + (3000 / cols) * c;
  const xAt = (c: number, y: number) => vpx + (xb(c) - vpx) * ((y - vpy) / (H - vpy));
  let tiles = '';
  for (let k = 0; k < rows; k++) {
    for (let c = 0; c < cols; c++) {
      const y0 = ys[k]!,
        y1 = ys[k + 1]!;
      const pts = [xAt(c, y0), y0, xAt(c + 1, y0), y0, xAt(c + 1, y1), y1, xAt(c, y1), y1].map(f).join(' ');
      const odd = (k + c) % 2 === 0;
      tiles += `<polygon points="${pts}" fill="${odd ? '#2f6f2c' : '#3a8034'}"/>`;
    }
    tiles += `<line x1="0" y1="${f(ys[k + 1]!)}" x2="${W}" y2="${f(ys[k + 1]!)}" stroke="#a8e07a" stroke-opacity=".12" stroke-width="2"/>`;
  }
  // brotes (izquierda)
  let plants = '';
  for (let k = 0; k < rows; k++) {
    const y1 = ys[k + 1]!,
      y0 = ys[k]!;
    const cy = (y0 + y1) / 2 + (y1 - y0) * 0.2;
    const sc = (cy - vpy) / (H - vpy);
    for (let c = 2; c < 5; c++) {
      if (r() < 0.25) continue;
      const cx = (xAt(c, cy) + xAt(c + 1, cy)) / 2;
      const s = sc * 1.25;
      const hue = r() < 0.5 ? '#7ddc4f' : '#5fc23b';
      plants += `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(s * 100) / 100})">
<ellipse cx="0" cy="6" rx="34" ry="9" fill="#000" opacity=".28"/>
<path d="M0 4 C -4 -30, 6 -52, 2 -78" stroke="#2c7a25" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M2 -40 C -40 -46, -54 -78, -50 -96 C -22 -92, -4 -70, 2 -40Z" fill="${hue}"/>
<path d="M2 -52 C 40 -60, 58 -92, 52 -112 C 22 -104, 4 -82, 2 -52Z" fill="#8ff05e"/>
<path d="M-50 -96 C -30 -80 -12 -60 2 -40" stroke="#1f5a1a" stroke-width="2" fill="none" opacity=".6"/>
<circle cx="2" cy="-84" r="13" fill="#ffd23f"/><circle cx="2" cy="-84" r="22" fill="url(#bud)"/>
</g>`;
    }
  }
  // siluetas en el horizonte (derecha)
  let walkers = '';
  for (let i = 0; i < 9; i++) {
    const k = Math.floor(r() * 3);
    const y = ys[k]! + (ys[k + 1]! - ys[k]!) * 0.85;
    const x = 1060 + r() * 520;
    const s = ((y - vpy) / (H - vpy)) * (0.9 + r() * 0.25);
    walkers += `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})" fill="#0b1a12" opacity=".92">
<ellipse cx="0" cy="2" rx="26" ry="7" fill="#000" opacity=".35"/>
<path d="M-12 0 L-8 -58 L-16 -96 C -18 -112 -6 -124 6 -120 L14 -96 L10 -58 L14 0 L4 0 L1 -48 L-2 0Z"/>
<circle cx="-2" cy="-132" r="15"/>
<path d="M-6 -104 L-58 -100 L-58 -92 L-6 -92Z"/><path d="M4 -100 L-46 -86 L-46 -78 L4 -88Z"/>
</g>`;
  }
  let flies = '';
  for (let i = 0; i < 46; i++) {
    const x = r() * W,
      y = 330 + r() * 520;
    flies += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(10 + r() * 16)}" fill="url(#fly)" opacity="${f(0.35 + r() * 0.6)}"/><circle cx="${f(x)}" cy="${f(y)}" r="2" fill="#fff9c4"/>`;
  }
  let rays = '';
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const x1 = 1190 + Math.cos(a) * 150,
      y1 = 280 + Math.sin(a) * 150;
    const x2 = 1190 + Math.cos(a - 0.05) * 560,
      y2 = 280 + Math.sin(a - 0.05) * 560;
    const x3 = 1190 + Math.cos(a + 0.05) * 560,
      y3 = 280 + Math.sin(a + 0.05) * 560;
    rays += `<polygon points="${f(x1)},${f(y1)} ${f(x2)},${f(y2)} ${f(x3)},${f(y3)}" fill="#ffe28a" opacity=".05"/>`;
  }
  return svg(
    W,
    H,
    `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06111d"/><stop offset=".45" stop-color="#163049"/><stop offset=".78" stop-color="#b8693a"/><stop offset="1" stop-color="#f3a64e"/></linearGradient>
<radialGradient id="sun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffe07a"/><stop offset=".6" stop-color="#ffd23f" stop-opacity=".5"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
<radialGradient id="fly"><stop offset="0" stop-color="#eaff8a" stop-opacity=".9"/><stop offset="1" stop-color="#eaff8a" stop-opacity="0"/></radialGradient>
<radialGradient id="bud"><stop offset="0" stop-color="#ffe680" stop-opacity=".8"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a060" stop-opacity=".7"/><stop offset=".35" stop-color="#1c3a2a" stop-opacity=".15"/><stop offset="1" stop-color="#05120a" stop-opacity=".55"/></linearGradient>
${v.def}
</defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${stars(r, 90, 260, '#dbeafe')}
${rays}
<circle cx="1190" cy="280" r="430" fill="url(#sun)" opacity=".45"/>
<circle cx="1190" cy="280" r="190" fill="url(#sun)"/>
<path d="M0 395 C 180 330 330 360 470 340 C 640 315 760 372 930 352 C 1110 330 1260 380 1420 350 C 1500 336 1560 345 1600 352 L1600 430 L0 430Z" fill="#14321f"/>
<path d="M0 410 C 220 372 390 400 560 386 C 760 370 900 404 1100 392 C 1300 380 1450 404 1600 396 L1600 440 L0 440Z" fill="#0f2618"/>
<g>${tiles}</g>
<rect y="${hor}" width="${W}" height="${H - hor}" fill="url(#haze)"/>
${walkers}
${plants}
${flies}
<path d="M-40 900 C 30 760 120 700 230 690 C 170 760 120 830 110 900Z" fill="#061109"/>
<path d="M1640 900 C 1560 770 1470 720 1360 716 C 1430 780 1480 840 1490 900Z" fill="#061109"/>
${v.use}`,
    'Plants vs. Zombies Online — concept art',
  );
}

function pvzScene() {
  const r = rng(12);
  const v = vignette('vig2', 0.7);
  let grid = '';
  const size = 120;
  for (let y = -1; y < 9; y++) {
    for (let x = -1; x < 15; x++) {
      const odd = (x + y) % 2 === 0;
      grid += `<rect x="${x * size + 20}" y="${y * size + 30}" width="${size}" height="${size}" fill="${odd ? '#2a6328' : '#317330'}"/>`;
    }
  }
  let leaves = '';
  for (let i = 0; i < 26; i++) {
    const x = r() * W,
      y = r() * H,
      s = 0.6 + r() * 1.4,
      a = r() * 360;
    const c = ['#7ddc4f', '#8ff05e', '#5fc23b', '#a6f27c'][Math.floor(r() * 4)];
    leaves += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)})"><path d="M0 0 C 30 -30 80 -30 110 0 C 80 30 30 30 0 0Z" fill="${c}" opacity=".92"/><path d="M0 0 L110 0" stroke="#1f5a1a" stroke-width="3" opacity=".55"/></g>`;
  }
  let suns = '';
  for (let i = 0; i < 7; i++) {
    const x = 120 + r() * 1360,
      y = 90 + r() * 700;
    suns += `<circle cx="${f(x)}" cy="${f(y)}" r="90" fill="url(#sun2)"/><circle cx="${f(x)}" cy="${f(y)}" r="26" fill="#ffd23f"/><circle cx="${f(x)}" cy="${f(y)}" r="26" fill="none" stroke="#fff3b0" stroke-width="4" opacity=".7"/>`;
  }
  let cards = '';
  for (let i = 0; i < 6; i++) {
    const x = 210 + i * 200;
    cards += `<g transform="translate(${x} 742) rotate(${f((i - 2.5) * 3)})"><rect x="-70" y="-90" width="140" height="180" rx="18" fill="#0d1f14" stroke="#7ddc4f" stroke-opacity=".55" stroke-width="3"/><rect x="-54" y="-74" width="108" height="92" rx="12" fill="#183d22"/><circle cx="0" cy="-28" r="26" fill="${['#7ddc4f', '#ffd23f', '#5fc23b', '#a6f27c', '#ffb020', '#8ff05e'][i]}"/><rect x="-44" y="34" width="88" height="12" rx="6" fill="#7ddc4f" opacity=".35"/><rect x="-30" y="56" width="60" height="10" rx="5" fill="#ffd23f" opacity=".45"/></g>`;
  }
  return svg(
    W,
    H,
    `<defs><radialGradient id="sun2"><stop offset="0" stop-color="#ffe680" stop-opacity=".7"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03100a" stop-opacity=".2"/><stop offset="1" stop-color="#03100a" stop-opacity=".85"/></linearGradient>${v.def}</defs>
<rect width="${W}" height="${H}" fill="#163d1d"/>${grid}${leaves}${suns}
<rect width="${W}" height="${H}" fill="url(#shade)"/>${cards}${v.use}`,
    'Plants vs. Zombies Online — concept scene',
  );
}

/* ═════════════════════════ ZOMBIE PANIC ONLINE ═════════════════════════ */
function zpoHouses(r: () => number, baseY: number, scale: number, color: string, windows: boolean) {
  let out = '';
  let x = -40;
  while (x < W + 40) {
    const w = (190 + r() * 120) * scale;
    const h = (120 + r() * 70) * scale;
    const roof = (70 + r() * 50) * scale;
    out += `<path d="M${f(x)} ${f(baseY)} L${f(x)} ${f(baseY - h)} L${f(x + w / 2)} ${f(baseY - h - roof)} L${f(x + w)} ${f(baseY - h)} L${f(x + w)} ${f(baseY)}Z" fill="${color}"/>`;
    if (r() < 0.6) out += `<rect x="${f(x + w * 0.7)}" y="${f(baseY - h - roof * 0.9)}" width="${f(18 * scale)}" height="${f(roof * 0.6)}" fill="${color}"/>`;
    if (windows) {
      for (let i = 0; i < 2; i++) {
        const lit = r() < 0.55;
        const wx = x + w * (0.2 + i * 0.42),
          wy = baseY - h * 0.7;
        out += `<rect x="${f(wx)}" y="${f(wy)}" width="${f(34 * scale)}" height="${f(30 * scale)}" fill="${lit ? (r() < 0.5 ? '#ffcf5a' : '#b6ff6a') : '#141026'}" opacity="${lit ? 0.9 : 1}"/>`;
        if (lit) out += `<rect x="${f(wx - 30 * scale)}" y="${f(wy - 30 * scale)}" width="${f(94 * scale)}" height="${f(90 * scale)}" fill="url(#win)"/>`;
      }
      out += `<rect x="${f(x + w * 0.44)}" y="${f(baseY - h * 0.42)}" width="${f(30 * scale)}" height="${f(h * 0.42)}" fill="#07050f"/>`;
    }
    x += w + (20 + r() * 50) * scale;
  }
  return out;
}
function zpoKey() {
  const r = rng(21);
  const v = vignette('vz', 0.8);
  let trees = '';
  for (let i = 0; i < 9; i++) {
    const x = r() * W,
      s = 0.7 + r() * 0.7;
    trees += `<g transform="translate(${f(x)} 640) scale(${f(s)})" fill="#06040c"><rect x="-8" y="-120" width="16" height="120"/><circle cx="0" cy="-160" r="70"/><circle cx="-44" cy="-130" r="48"/><circle cx="46" cy="-124" r="50"/></g>`;
  }
  let fence = '';
  for (let x = 0; x < W; x += 34) fence += `<path d="M${x} 760 L${x} 700 L${x + 11} 686 L${x + 22} 700 L${x + 22} 760Z" fill="#0b0816"/>`;
  fence += `<rect x="0" y="712" width="${W}" height="10" fill="#0b0816"/><rect x="0" y="738" width="${W}" height="10" fill="#0b0816"/>`;
  let beams = '';
  const origins = [
    [260, 920, -18],
    [620, 940, -4],
    [980, 940, 8],
    [1340, 920, 22],
  ];
  const beamColors = ['#b6ff6a', '#7cf7ff', '#ffe27a', '#c9a6ff'];
  origins.forEach(([x, y, a], i) => {
    beams += `<g transform="translate(${x} ${y}) rotate(${a})"><polygon points="-14,0 14,0 230,-760 -230,-760" fill="url(#beam${i})"/></g>`;
  });
  let walkers = '';
  for (let i = 0; i < 7; i++) {
    const x = 120 + r() * 1360,
      s = 0.55 + r() * 0.4;
    walkers += `<g transform="translate(${f(x)} 790) scale(${f(s)})" fill="#04030a"><path d="M-14 0 L-10 -64 L-20 -104 C -22 -122 -8 -134 6 -130 L16 -104 L12 -64 L16 0 L4 0 L1 -54 L-3 0Z"/><circle cx="-4" cy="-146" r="17"/><path d="M-8 -112 L-66 -104 L-66 -95 L-8 -98Z"/><path d="M6 -108 L-52 -90 L-52 -81 L6 -94Z"/></g>`;
  }
  return svg(
    W,
    H,
    `<defs>
<linearGradient id="zsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07050f"/><stop offset=".55" stop-color="#1a1036"/><stop offset=".85" stop-color="#2a1a4a"/><stop offset="1" stop-color="#1a2a12"/></linearGradient>
<radialGradient id="moon"><stop offset="0" stop-color="#f4ffd6"/><stop offset=".5" stop-color="#c8ff6a"/><stop offset=".72" stop-color="#a3ff3c" stop-opacity=".35"/><stop offset="1" stop-color="#a3ff3c" stop-opacity="0"/></radialGradient>
<radialGradient id="win"><stop offset="0" stop-color="#ffd76a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
<linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3ff3c" stop-opacity="0"/><stop offset=".6" stop-color="#8cff3c" stop-opacity=".18"/><stop offset="1" stop-color="#3f7a12" stop-opacity=".5"/></linearGradient>
${beamColors.map((c, i) => `<linearGradient id="beam${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('')}
${v.def}
</defs>
<rect width="${W}" height="${H}" fill="url(#zsky)"/>
${stars(r, 160, 520)}
<circle cx="1180" cy="230" r="360" fill="url(#moon)" opacity=".55"/>
<circle cx="1180" cy="230" r="128" fill="url(#moon)"/>
<circle cx="1140" cy="200" r="22" fill="#9be04a" opacity=".35"/><circle cx="1215" cy="262" r="14" fill="#9be04a" opacity=".3"/><circle cx="1196" cy="186" r="9" fill="#9be04a" opacity=".3"/>
<path d="M0 560 C 260 520 520 560 800 540 C 1080 520 1340 556 1600 534 L1600 640 L0 640Z" fill="#0e0a1e"/>
${zpoHouses(r, 640, 0.62, '#120c24', false)}
${trees}
${zpoHouses(r, 700, 1, '#0a0716', true)}
${beams}
<rect x="0" y="560" width="${W}" height="340" fill="url(#fog)"/>
${fence}
${walkers}
<rect x="0" y="790" width="${W}" height="110" fill="#05030a"/>
<rect x="0" y="700" width="${W}" height="200" fill="url(#fog)" opacity=".7"/>
${v.use}`,
    'Zombie Panic Online — concept art',
  );
}

function zpoScene() {
  const r = rng(22);
  const v = vignette('vz2', 0.85);
  let hedges = '';
  for (let i = 0; i < 14; i++) {
    const x = r() * W,
      y = 300 + r() * 520,
      w = 160 + r() * 360;
    hedges += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(60 + r() * 40)}" rx="26" fill="#0c1a0a" opacity=".9"/>`;
  }
  let beams = '';
  for (let i = 0; i < 4; i++) {
    const cx = 260 + i * 360 + r() * 60;
    const a = -30 + r() * 60;
    beams += `<g transform="translate(${f(cx)} 880) rotate(${f(a)})"><polygon points="-10,0 10,0 260,-820 -260,-820" fill="url(#b2)"/></g><circle cx="${f(cx)}" cy="880" r="22" fill="#eaffc2"/>`;
  }
  let motes = '';
  for (let i = 0; i < 120; i++) motes += `<circle cx="${f(r() * W)}" cy="${f(r() * H)}" r="${f(0.8 + r() * 2.2)}" fill="#d9ff9a" opacity="${f(r() * 0.5)}"/>`;
  return svg(
    W,
    H,
    `<defs><linearGradient id="b2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e2ff9a" stop-opacity=".6"/><stop offset="1" stop-color="#a3ff3c" stop-opacity="0"/></linearGradient>
<linearGradient id="zs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0716"/><stop offset="1" stop-color="#16301a"/></linearGradient>
<radialGradient id="mist" cx="50%" cy="80%" r="70%"><stop offset="0" stop-color="#a3ff3c" stop-opacity=".25"/><stop offset="1" stop-color="#a3ff3c" stop-opacity="0"/></radialGradient>${v.def}</defs>
<rect width="${W}" height="${H}" fill="url(#zs)"/><rect width="${W}" height="${H}" fill="url(#mist)"/>${hedges}${beams}${motes}${v.use}`,
    'Zombie Panic Online — concept scene',
  );
}

/* ═════════════════════════ BIKER MICE FROM MARS ONLINE ═════════════════════════ */
function bmfmoKey() {
  const r = rng(31);
  const v = vignette('vb', 0.7);
  const vpx = 800,
    vpy = 470;
  let streaks = '';
  for (let i = 0; i < 60; i++) {
    const y = 480 + r() * 420,
      x = r() * W,
      len = 120 + r() * 420;
    streaks += `<rect x="${f(x)}" y="${f(y)}" width="${f(len)}" height="${f(1 + r() * 3)}" fill="url(#streak)" opacity="${f(0.3 + r() * 0.6)}"/>`;
  }
  let towers = '';
  for (let i = 0; i < 16; i++) {
    const x = r() * W,
      w = 30 + r() * 70,
      h = 60 + r() * 220;
    towers += `<rect x="${f(x)}" y="${f(vpy - h)}" width="${f(w)}" height="${f(h)}" fill="#14070a"/>`;
    for (let j = 0; j < 4; j++) if (r() < 0.6) towers += `<rect x="${f(x + 6 + r() * (w - 14))}" y="${f(vpy - h + 10 + r() * (h - 20))}" width="4" height="4" fill="#ff8a3d" opacity=".9"/>`;
  }
  let lines = '';
  for (let i = -6; i <= 6; i++) {
    const xb = vpx + i * 260;
    lines += `<line x1="${vpx}" y1="${vpy}" x2="${f(xb)}" y2="${H}" stroke="#ff4d2e" stroke-opacity="${i === -3 || i === 3 ? 0.9 : 0.12}" stroke-width="${i === -3 || i === 3 ? 4 : 1.5}"/>`;
  }
  for (let k = 1; k < 9; k++) {
    const y = vpy + (H - vpy) * Math.pow(k / 9, 1.8);
    lines += `<line x1="0" y1="${f(y)}" x2="${W}" y2="${f(y)}" stroke="#ff4d2e" stroke-opacity=".12" stroke-width="1.5"/>`;
  }
  let checks = '';
  for (let x = 0; x < W; x += 40) for (let row = 0; row < 2; row++) if ((x / 40 + row) % 2 === 0) checks += `<rect x="${x}" y="${862 + row * 19}" width="40" height="19" fill="#f5f0e8"/>`;
  let craters = '';
  for (let i = 0; i < 9; i++) {
    const a = r() * Math.PI * 2,
      d = r() * 150;
    craters += `<circle cx="${f(1210 + Math.cos(a) * d)}" cy="${f(220 + Math.sin(a) * d)}" r="${f(8 + r() * 26)}" fill="#7a1a12" opacity=".45"/>`;
  }
  const trail = (x: number, y: number, c: string) =>
    `<path d="M${x} ${y} C ${x - 200} ${y + 30} ${x - 480} ${y + 70} ${x - 760} ${y + 160}" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M${x} ${y} C ${x - 200} ${y + 30} ${x - 480} ${y + 70} ${x - 760} ${y + 160}" stroke="#fff3d6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="${x}" cy="${y}" r="36" fill="url(#flare)"/>`;
  return svg(
    W,
    H,
    `<defs>
<linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0406"/><stop offset=".6" stop-color="#2a0b10"/><stop offset="1" stop-color="#5a1410"/></linearGradient>
<radialGradient id="planet" cx="40%" cy="35%"><stop offset="0" stop-color="#ff8a5a"/><stop offset=".55" stop-color="#c2331f"/><stop offset="1" stop-color="#4a0d0a"/></radialGradient>
<radialGradient id="pglow"><stop offset=".5" stop-color="#ff5a2e" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a2e" stop-opacity="0"/></radialGradient>
<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0a0c"/><stop offset="1" stop-color="#0c0506"/></linearGradient>
<linearGradient id="streak" x1="0" x2="1"><stop offset="0" stop-color="#ffb020" stop-opacity="0"/><stop offset=".7" stop-color="#ff6a2b"/><stop offset="1" stop-color="#fff1c2"/></linearGradient>
<radialGradient id="flare"><stop offset="0" stop-color="#fff6dc"/><stop offset=".4" stop-color="#ffb020" stop-opacity=".7"/><stop offset="1" stop-color="#ff2e63" stop-opacity="0"/></radialGradient>
<radialGradient id="hglow" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#ff6a2b" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a2b" stop-opacity="0"/></radialGradient>
${v.def}
</defs>
<rect width="${W}" height="${H}" fill="url(#bsky)"/>
${stars(r, 120, 420, '#ffd9c7')}
<circle cx="1210" cy="220" r="330" fill="url(#pglow)"/>
<circle cx="1210" cy="220" r="190" fill="url(#planet)"/>${craters}
<ellipse cx="1210" cy="230" rx="300" ry="40" fill="none" stroke="#ffb59a" stroke-opacity=".35" stroke-width="3" transform="rotate(-12 1210 230)"/>
<rect y="300" width="${W}" height="${vpy - 300}" fill="url(#hglow)"/>
${towers}
<rect y="${vpy}" width="${W}" height="${H - vpy}" fill="url(#road)"/>
${lines}
${streaks}
${trail(1230, 640, '#ff6a2b')}${trail(980, 720, '#ff2e63')}${trail(1420, 770, '#ffb020')}
${checks}
${v.use}`,
    'Biker Mice from Mars Online — concept art',
  );
}

function bmfmoScene() {
  const r = rng(32);
  const v = vignette('vb2', 0.6);
  let flag = '';
  const cs = 70;
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 10; x++) {
      const wave = Math.sin((x + y) * 0.6) * 18;
      if ((x + y) % 2 === 0) flag += `<rect x="${f(x * cs)}" y="${f(y * cs + wave)}" width="${cs}" height="${cs}" fill="#f5efe6"/>`;
    }
  let trails = '';
  for (let i = 0; i < 26; i++) {
    const y = r() * H,
      c = ['#ff6a2b', '#ff2e63', '#ffb020', '#ff8a5a'][Math.floor(r() * 4)];
    trails += `<path d="M${W + 40} ${f(y)} C ${f(1100 - r() * 200)} ${f(y + 40)} ${f(600 - r() * 200)} ${f(y + 90)} -40 ${f(y + 150 + r() * 80)}" stroke="${c}" stroke-width="${f(2 + r() * 10)}" fill="none" opacity="${f(0.35 + r() * 0.6)}"/>`;
  }
  return svg(
    W,
    H,
    `<defs><linearGradient id="bs2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a0608"/><stop offset="1" stop-color="#3a0c0e"/></linearGradient>${v.def}</defs>
<rect width="${W}" height="${H}" fill="url(#bs2)"/>
<g transform="translate(860 120) rotate(-8)" opacity=".92"><rect x="-10" y="-20" width="12" height="760" fill="#2a1416"/>${flag}</g>
${trails}
<circle cx="380" cy="430" r="210" fill="none" stroke="#ff6a2b" stroke-width="26" opacity=".85"/><circle cx="380" cy="430" r="150" fill="none" stroke="#ffb020" stroke-width="6" stroke-dasharray="22 16" opacity=".8"/><circle cx="380" cy="430" r="46" fill="#ff6a2b"/>
${Array.from({ length: 12 }, (_, i) => `<line x1="380" y1="430" x2="${f(380 + Math.cos((i / 12) * Math.PI * 2) * 150)}" y2="${f(430 + Math.sin((i / 12) * Math.PI * 2) * 150)}" stroke="#ff8a5a" stroke-width="5" opacity=".7"/>`).join('')}
${v.use}`,
    'Biker Mice from Mars Online — concept scene',
  );
}

/* ═════════════════════════ BOMBERMAN 64 ONLINE ═════════════════════════ */
function isoBlock(cx: number, cy: number, tw: number, th: number, h: number, top: string, left: string, right: string) {
  const p = (pts: number[][]) => pts.map(([x, y]) => `${f(x!)},${f(y!)}`).join(' ');
  return (
    `<polygon points="${p([[cx - tw / 2, cy], [cx, cy + th / 2], [cx, cy + th / 2 - h], [cx - tw / 2, cy - h]])}" fill="${left}"/>` +
    `<polygon points="${p([[cx + tw / 2, cy], [cx, cy + th / 2], [cx, cy + th / 2 - h], [cx + tw / 2, cy - h]])}" fill="${right}"/>` +
    `<polygon points="${p([[cx, cy - th / 2 - h], [cx + tw / 2, cy - h], [cx, cy + th / 2 - h], [cx - tw / 2, cy - h]])}" fill="${top}"/>`
  );
}
function bombermanArena(seed: number, ox: number, oy: number, tw: number, n: number, blasts: number[][]) {
  const r = rng(seed);
  const th = tw / 2;
  const scr = (i: number, j: number) => [ox + (i - j) * (tw / 2), oy + (i + j) * (th / 2)];
  let floor = '';
  let blocks: { d: number; s: string }[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const [x, y] = scr(i, j);
      const odd = (i + j) % 2 === 0;
      floor += `<polygon points="${f(x!)},${f(y! - th / 2)} ${f(x! + tw / 2)},${f(y!)} ${f(x!)},${f(y! + th / 2)} ${f(x! - tw / 2)},${f(y!)}" fill="${odd ? '#3a1f3e' : '#432447'}"/>`;
      const edge = i === 0 || j === 0 || i === n - 1 || j === n - 1;
      const pillar = i % 2 === 1 && j % 2 === 1;
      if (edge || pillar) blocks.push({ d: i + j, s: isoBlock(x!, y!, tw, th, th * 0.9, '#6b3a6e', '#2a1230', '#4a2350') });
      else if (r() < 0.22 && !blasts.some(([bi, bj]) => bi === i || bj === j)) blocks.push({ d: i + j, s: isoBlock(x!, y!, tw * 0.86, th * 0.86, th * 0.7, '#ffb020', '#a3561a', '#d07a1f') });
    }
  let fx = '';
  for (const [bi, bj] of blasts) {
    for (let k = -2; k <= 2; k++) {
      for (const [i, j] of [
        [bi! + k, bj!],
        [bi!, bj! + k],
      ]) {
        if (i! <= 0 || j! <= 0 || i! >= n - 1 || j! >= n - 1) continue;
        const [x, y] = scr(i!, j!);
        fx += `<ellipse cx="${f(x!)}" cy="${f(y!)}" rx="${f(tw * 0.62)}" ry="${f(th * 0.62)}" fill="url(#blast)"/>`;
      }
    }
    const [x, y] = scr(bi!, bj!);
    fx += `<circle cx="${f(x!)}" cy="${f(y! - th * 0.3)}" r="${f(tw * 0.9)}" fill="url(#core)"/>`;
  }
  blocks = blocks.sort((a, b) => a.d - b.d);
  return { floor, blocks: blocks.map((b) => b.s).join(''), fx, scr, th };
}
function bomb(x: number, y: number, s: number) {
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><ellipse cx="0" cy="34" rx="34" ry="10" fill="#000" opacity=".4"/><circle cx="0" cy="0" r="34" fill="#141420"/><circle cx="-11" cy="-12" r="10" fill="#fff" opacity=".22"/><rect x="-9" y="-44" width="18" height="12" rx="3" fill="#2a2a38"/><path d="M0 -44 C 6 -62 22 -66 30 -58" stroke="#c8a66a" stroke-width="4" fill="none"/><circle cx="31" cy="-58" r="14" fill="url(#spark)"/><circle cx="31" cy="-58" r="4" fill="#fff"/></g>`;
}
function bombermanKey() {
  const v = vignette('vbm', 0.7);
  const a = bombermanArena(41, 800, 170, 118, 11, [
    [3, 5],
    [7, 3],
  ]);
  const [bx, by] = a.scr(5, 7);
  const [bx2, by2] = a.scr(8, 6);
  let sparks = '';
  const r = rng(42);
  for (let i = 0; i < 70; i++) sparks += `<circle cx="${f(r() * W)}" cy="${f(r() * H)}" r="${f(1 + r() * 3)}" fill="${r() < 0.5 ? '#ffd27a' : '#ff8a3d'}" opacity="${f(0.3 + r() * 0.7)}"/>`;
  return svg(
    W,
    H,
    `<defs>
<radialGradient id="bbg" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="#3a1838"/><stop offset="1" stop-color="#0c0612"/></radialGradient>
<radialGradient id="blast"><stop offset="0" stop-color="#fff4c9"/><stop offset=".35" stop-color="#ffb020" stop-opacity=".9"/><stop offset=".7" stop-color="#ff4d6d" stop-opacity=".45"/><stop offset="1" stop-color="#ff4d6d" stop-opacity="0"/></radialGradient>
<radialGradient id="core"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#ffe08a" stop-opacity=".9"/><stop offset=".6" stop-color="#ff7a2b" stop-opacity=".45"/><stop offset="1" stop-color="#ff4d6d" stop-opacity="0"/></radialGradient>
<radialGradient id="spark"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffb020" stop-opacity=".8"/><stop offset="1" stop-color="#ff4d6d" stop-opacity="0"/></radialGradient>
${v.def}
</defs>
<rect width="${W}" height="${H}" fill="url(#bbg)"/>
${a.floor}${a.fx}${a.blocks}
${bomb(bx!, by! - 20, 1.2)}${bomb(bx2!, by2! - 20, 1)}
${sparks}
${v.use}`,
    'Bomberman 64 Online — concept art',
  );
}
function bombermanScene() {
  const v = vignette('vbm2', 0.65);
  const a = bombermanArena(43, 800, -40, 190, 9, [[4, 4]]);
  const r = rng(44);
  let bombs = '';
  for (const [i, j] of [
    [2, 5],
    [6, 2],
    [5, 6],
  ]) {
    const [x, y] = a.scr(i!, j!);
    bombs += bomb(x!, y! - 30, 1.6);
  }
  let sparks = '';
  for (let i = 0; i < 90; i++) sparks += `<circle cx="${f(r() * W)}" cy="${f(r() * H)}" r="${f(1 + r() * 3)}" fill="#ffd27a" opacity="${f(r() * 0.8)}"/>`;
  return svg(
    W,
    H,
    `<defs><radialGradient id="bbg2" cx="50%" cy="50%" r="80%"><stop offset="0" stop-color="#40183e"/><stop offset="1" stop-color="#0c0612"/></radialGradient>
<radialGradient id="blast"><stop offset="0" stop-color="#fff4c9"/><stop offset=".35" stop-color="#ffb020" stop-opacity=".9"/><stop offset=".7" stop-color="#ff4d6d" stop-opacity=".45"/><stop offset="1" stop-color="#ff4d6d" stop-opacity="0"/></radialGradient>
<radialGradient id="core"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffe08a" stop-opacity=".9"/><stop offset=".6" stop-color="#ff7a2b" stop-opacity=".45"/><stop offset="1" stop-color="#ff4d6d" stop-opacity="0"/></radialGradient>
<radialGradient id="spark"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffb020" stop-opacity=".8"/><stop offset="1" stop-color="#ff4d6d" stop-opacity="0"/></radialGradient>${v.def}</defs>
<rect width="${W}" height="${H}" fill="url(#bbg2)"/>${a.floor}${a.fx}${a.blocks}${bombs}${sparks}${v.use}`,
    'Bomberman 64 Online — concept scene',
  );
}

/* ═════════════════════════ GOLDENEYE 007 ONLINE ═════════════════════════ */
function contours(r: () => number, n: number, color: string, opacity: number) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const base = 60 + i * (H / n);
    const amp = 20 + r() * 40,
      freq = 0.004 + r() * 0.004,
      ph = r() * 10;
    let d = `M0 ${f(base)}`;
    for (let x = 0; x <= W; x += 40) d += ` L${x} ${f(base + Math.sin(x * freq + ph) * amp + Math.sin(x * freq * 2.7 + ph) * amp * 0.35)}`;
    s += `<path d="${d}" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1.5"/>`;
  }
  return s;
}
function goldeneyeKey() {
  const r = rng(51);
  const v = vignette('vg', 0.75);
  const cx = 1080,
    cy = 450;
  let rings = '';
  for (let i = 1; i <= 5; i++) rings += `<circle cx="${cx}" cy="${cy}" r="${i * 62}" fill="none" stroke="#4fd1c5" stroke-opacity="${0.12 + i * 0.04}" stroke-width="${i === 5 ? 3 : 1.5}"/>`;
  let ticks = '';
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2,
      r1 = 310,
      r2 = i % 6 === 0 ? 290 : 300;
    ticks += `<line x1="${f(cx + Math.cos(a) * r1)}" y1="${f(cy + Math.sin(a) * r1)}" x2="${f(cx + Math.cos(a) * r2)}" y2="${f(cy + Math.sin(a) * r2)}" stroke="#4fd1c5" stroke-opacity=".6" stroke-width="2"/>`;
  }
  let blips = '';
  for (let i = 0; i < 4; i++) {
    const a = r() * Math.PI * 2,
      d = 60 + r() * 220;
    const x = cx + Math.cos(a) * d,
      y = cy + Math.sin(a) * d;
    blips += `<circle cx="${f(x)}" cy="${f(y)}" r="26" fill="url(#blip)"/><circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#ffd27a"/>`;
  }
  let data = '';
  for (let i = 0; i < 14; i++) data += `<rect x="96" y="${200 + i * 26}" width="${f(60 + r() * 240)}" height="8" rx="4" fill="#4fd1c5" opacity="${f(0.15 + r() * 0.35)}"/>`;
  let scan = '';
  for (let y = 0; y < H; y += 4) scan += `<rect y="${y}" width="${W}" height="1" fill="#000" opacity=".18"/>`;
  return svg(
    W,
    H,
    `<defs>
<radialGradient id="gbg" cx="65%" cy="50%" r="80%"><stop offset="0" stop-color="#0f2226"/><stop offset="1" stop-color="#03070a"/></radialGradient>
<linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4fd1c5" stop-opacity="0"/><stop offset="1" stop-color="#4fd1c5" stop-opacity=".55"/></linearGradient>
<radialGradient id="blip"><stop offset="0" stop-color="#e8b04a" stop-opacity=".8"/><stop offset="1" stop-color="#e8b04a" stop-opacity="0"/></radialGradient>
<radialGradient id="lens" cx="50%" cy="50%" r="50%"><stop offset=".7" stop-color="#e8b04a" stop-opacity="0"/><stop offset=".95" stop-color="#e8b04a" stop-opacity=".25"/><stop offset="1" stop-color="#e8b04a" stop-opacity="0"/></radialGradient>
${v.def}
</defs>
<rect width="${W}" height="${H}" fill="url(#gbg)"/>
${contours(r, 22, '#4fd1c5', 0.09)}
<g stroke="#4fd1c5" stroke-opacity=".08">${Array.from({ length: 33 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="${H}"/>`).join('')}${Array.from({ length: 19 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="${W}" y2="${i * 50}"/>`).join('')}</g>
<circle cx="${cx}" cy="${cy}" r="330" fill="url(#lens)"/>
${rings}${ticks}
<path d="M${cx} ${cy} L${cx + 310} ${cy} A310 310 0 0 0 ${f(cx + 310 * Math.cos(-0.7))} ${f(cy + 310 * Math.sin(-0.7))}Z" fill="url(#sweep)"/>
<line x1="${cx - 330}" y1="${cy}" x2="${cx + 330}" y2="${cy}" stroke="#4fd1c5" stroke-opacity=".35"/><line x1="${cx}" y1="${cy - 330}" x2="${cx}" y2="${cy + 330}" stroke="#4fd1c5" stroke-opacity=".35"/>
${blips}
<g transform="translate(470 470)" stroke="#e8b04a" fill="none" stroke-width="3"><circle r="120" stroke-opacity=".8"/><circle r="8" fill="#e8b04a"/><line x1="-170" y1="0" x2="-40" y2="0"/><line x1="40" y1="0" x2="170" y2="0"/><line x1="0" y1="-170" x2="0" y2="-40"/><line x1="0" y1="40" x2="0" y2="170"/><path d="M-150 -150 L-150 -110 M-150 -150 L-110 -150 M150 -150 L150 -110 M150 -150 L110 -150 M-150 150 L-150 110 M-150 150 L-110 150 M150 150 L150 110 M150 150 L110 150" stroke-opacity=".7"/></g>
<rect x="72" y="170" width="330" height="410" rx="14" fill="#06120f" fill-opacity=".6" stroke="#4fd1c5" stroke-opacity=".3"/>${data}
${scan}
${v.use}`,
    'GoldenEye 007 Online — concept art',
  );
}
function goldeneyeScene() {
  const r = rng(52);
  const v = vignette('vg2', 0.7);
  let rooms = '';
  for (let i = 0; i < 22; i++) {
    const x = 80 + r() * 1360,
      y = 80 + r() * 680,
      w = 80 + r() * 220,
      h = 60 + r() * 160;
    rooms += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="#4fd1c5" fill-opacity=".04" stroke="#7fe3d8" stroke-opacity=".45" stroke-width="2"/>`;
  }
  let route = 'M120 820';
  for (let i = 0; i < 9; i++) route += ` L${f(200 + i * 150 + r() * 60)} ${f(150 + r() * 650)}`;
  let marks = '';
  for (let i = 0; i < 6; i++) {
    const x = 160 + r() * 1280,
      y = 120 + r() * 660;
    marks += `<g transform="translate(${f(x)} ${f(y)})"><circle r="18" fill="none" stroke="#e8b04a" stroke-width="3"/><circle r="5" fill="#e8b04a"/><circle r="44" fill="url(#mk)"/></g>`;
  }
  return svg(
    W,
    H,
    `<defs><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#06202a"/><stop offset="1" stop-color="#030a0e"/></linearGradient><radialGradient id="mk"><stop offset="0" stop-color="#e8b04a" stop-opacity=".35"/><stop offset="1" stop-color="#e8b04a" stop-opacity="0"/></radialGradient>${v.def}</defs>
<rect width="${W}" height="${H}" fill="url(#gs)"/>
<g stroke="#7fe3d8" stroke-opacity=".08">${Array.from({ length: 65 }, (_, i) => `<line x1="${i * 25}" y1="0" x2="${i * 25}" y2="${H}"/>`).join('')}${Array.from({ length: 37 }, (_, i) => `<line x1="0" y1="${i * 25}" x2="${W}" y2="${i * 25}"/>`).join('')}</g>
${rooms}<path d="${route}" fill="none" stroke="#e8b04a" stroke-width="4" stroke-dasharray="14 12" opacity=".85"/>${marks}${v.use}`,
    'GoldenEye 007 Online — concept scene',
  );
}

/* ═════════════════════════ EMBLEMAS ═════════════════════════ */
function emblem(id: string, a: string, b: string, inner: string, shape: 'hex' | 'circle' | 'oct' | 'shield' | 'square') {
  const S = 800;
  const c = 400;
  const shapes: Record<string, string> = {
    hex: `<polygon points="${Array.from({ length: 6 }, (_, i) => `${f(c + Math.cos((i / 6) * Math.PI * 2 - Math.PI / 2) * 330)},${f(c + Math.sin((i / 6) * Math.PI * 2 - Math.PI / 2) * 330)}`).join(' ')}"`,
    oct: `<polygon points="${Array.from({ length: 8 }, (_, i) => `${f(c + Math.cos((i / 8) * Math.PI * 2 + Math.PI / 8) * 330)},${f(c + Math.sin((i / 8) * Math.PI * 2 + Math.PI / 8) * 330)}`).join(' ')}"`,
    circle: `<circle cx="${c}" cy="${c}" r="320"`,
    shield: `<path d="M400 70 L690 160 C 690 430 600 620 400 730 C 200 620 110 430 110 160Z"`,
    square: `<rect x="90" y="90" width="620" height="620" rx="120"`,
  };
  return svg(
    S,
    S,
    `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<radialGradient id="${id}bg" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${a}" stop-opacity=".22"/><stop offset="1" stop-color="#05070d" stop-opacity="0"/></radialGradient></defs>
<rect width="${S}" height="${S}" fill="#070a12"/><rect width="${S}" height="${S}" fill="url(#${id}bg)"/>
${shapes[shape]} fill="#0b0f1b" stroke="url(#${id}g)" stroke-width="16"/>
${shapes[shape]} fill="none" stroke="${a}" stroke-opacity=".25" stroke-width="2" transform="translate(400 400) scale(.9) translate(-400 -400)"/>
${inner}`,
    `${id} emblem`,
  );
}

const emblems = {
  'zombie-panic-emblem.svg': emblem(
    'zp',
    '#a3ff3c',
    '#9b6bff',
    `<circle cx="400" cy="360" r="140" fill="#a3ff3c"/><circle cx="350" cy="320" r="26" fill="#7fd12a" opacity=".6"/><circle cx="440" cy="400" r="18" fill="#7fd12a" opacity=".6"/><path d="M260 470 L300 400 L340 470 L380 380 L420 470 L460 395 L500 470 L540 410 L560 470Z" fill="#0b0f1b"/>${[0, 1, 2, 3].map((i) => `<circle cx="${310 + i * 60}" cy="560" r="18" fill="${['#b6ff6a', '#7cf7ff', '#ffe27a', '#c9a6ff'][i]}"/>`).join('')}`,
    'hex',
  ),
  'bomberman-64-emblem.svg': emblem(
    'bm',
    '#ffb020',
    '#ff4d6d',
    `<circle cx="400" cy="430" r="150" fill="#141420" stroke="#ffb020" stroke-width="6"/><circle cx="350" cy="380" r="34" fill="#fff" opacity=".2"/><rect x="370" y="250" width="60" height="40" rx="8" fill="#2a2a38"/><path d="M400 250 C 420 190 470 180 500 200" stroke="#e3c08a" stroke-width="10" fill="none"/><circle cx="505" cy="200" r="46" fill="#ffb020" opacity=".35"/><circle cx="505" cy="200" r="18" fill="#fff3b0"/>${[0, 1, 2, 3].map((i) => `<rect x="${292 + i * 56}" y="610" width="40" height="14" rx="7" fill="${['#ffb020', '#ff4d6d', '#4cc9f0', '#a3ff3c'][i]}"/>`).join('')}`,
    'oct',
  ),
  'bmfmo-emblem.svg': emblem(
    'bk',
    '#ff6a2b',
    '#ff2e63',
    `<circle cx="400" cy="400" r="170" fill="none" stroke="#ff6a2b" stroke-width="40"/><circle cx="400" cy="400" r="110" fill="none" stroke="#ffb020" stroke-width="8" stroke-dasharray="26 18"/><circle cx="400" cy="400" r="40" fill="#ff6a2b"/>${Array.from({ length: 8 }, (_, i) => `<line x1="400" y1="400" x2="${f(400 + Math.cos((i / 8) * Math.PI * 2) * 110)}" y2="${f(400 + Math.sin((i / 8) * Math.PI * 2) * 110)}" stroke="#ff8a5a" stroke-width="8"/>`).join('')}<path d="M430 300 L360 420 L410 420 L370 520 L470 380 L420 380 L460 300Z" fill="#fff3d6"/>`,
    'shield',
  ),
  'pvz-emblem.svg': emblem(
    'pz',
    '#7ddc4f',
    '#ffd23f',
    `<circle cx="470" cy="290" r="70" fill="#ffd23f"/><circle cx="470" cy="290" r="110" fill="#ffd23f" opacity=".15"/><path d="M380 600 C 370 520 390 440 400 360" stroke="#3a9a2c" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M395 470 C 300 470 250 400 250 340 C 330 340 390 390 395 470Z" fill="#7ddc4f"/><path d="M398 420 C 470 400 520 340 520 290 C 450 300 405 350 398 420Z" fill="#8ff05e"/><rect x="250" y="590" width="300" height="28" rx="14" fill="#2a6328"/>`,
    'square',
  ),
  'goldeneye-emblem.svg': emblem(
    'ge',
    '#e8b04a',
    '#4fd1c5',
    `<circle cx="400" cy="400" r="190" fill="none" stroke="#4fd1c5" stroke-opacity=".5" stroke-width="3"/><circle cx="400" cy="400" r="130" fill="none" stroke="#e8b04a" stroke-width="10"/><circle cx="400" cy="400" r="16" fill="#e8b04a"/><line x1="200" y1="400" x2="300" y2="400" stroke="#e8b04a" stroke-width="10"/><line x1="500" y1="400" x2="600" y2="400" stroke="#e8b04a" stroke-width="10"/><line x1="400" y1="200" x2="400" y2="300" stroke="#e8b04a" stroke-width="10"/><line x1="400" y1="500" x2="400" y2="600" stroke="#e8b04a" stroke-width="10"/><path d="M400 400 L590 400 A190 190 0 0 0 534 266Z" fill="#4fd1c5" opacity=".25"/>`,
    'circle',
  ),
};

/* ═════════════════════ MARCA RETRO ONLINE HUB (portal del launcher) ═════════════════════ */
const ISO_DEFS = `<linearGradient id="ohe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb25b"/><stop offset=".55" stop-color="#ff6a3d"/><stop offset="1" stop-color="#e2366b"/></linearGradient><linearGradient id="ohc" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#4f7bff"/><stop offset="1" stop-color="#43d9c5"/></linearGradient>`;
const ISO_BODY = `<path d="M32 11 L50.2 21.5 L50.2 42.5 L32 53 L13.8 42.5 L13.8 21.5 Z" fill="none" stroke="url(#ohe)" stroke-width="4" stroke-linejoin="round"/><ellipse cx="32" cy="32" rx="22.5" ry="8" fill="none" stroke="url(#ohc)" stroke-width="1.75" transform="rotate(-28 32 32)"/><path d="M28.4 25.1 L40 32 L28.4 38.9 Z" fill="url(#ohe)" stroke="url(#ohe)" stroke-width="2.25" stroke-linejoin="round"/><circle cx="51.9" cy="21.6" r="2.5" fill="#43d9c5"/><circle cx="12.1" cy="42.5" r="1.9" fill="#4f7bff"/>`;
const isotype = (bg: boolean) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Retro Online Hub"><defs>${ISO_DEFS}</defs>${bg ? '<rect x="2" y="2" width="60" height="60" rx="14" fill="#10131b"/>' : ''}${ISO_BODY}</svg>\n`;
const horizontal = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 64" width="420" height="64" role="img" aria-label="Retro Online Hub"><defs>${ISO_DEFS}</defs>${ISO_BODY}<text x="76" y="42" font-family="'Chakra Petch','Segoe UI',Arial,sans-serif" font-weight="700" font-size="28" letter-spacing="2" fill="#eef1f8">RETRO ONLINE</text><text x="338" y="42" font-family="'Chakra Petch','Segoe UI',Arial,sans-serif" font-weight="600" font-size="28" letter-spacing="2" fill="url(#ohe)">HUB</text></svg>\n`;

async function main() {
  await mkdir(ART, { recursive: true });
  await mkdir(BRAND, { recursive: true });
  const files: Record<string, string> = {
    'pvz-key.svg': pvzKey(),
    'pvz-scene.svg': pvzScene(),
    'zombie-panic-key.svg': zpoKey(),
    'zombie-panic-scene.svg': zpoScene(),
    'bmfmo-key.svg': bmfmoKey(),
    'bmfmo-scene.svg': bmfmoScene(),
    'bomberman-64-key.svg': bombermanKey(),
    'bomberman-64-scene.svg': bombermanScene(),
    'goldeneye-key.svg': goldeneyeKey(),
    'goldeneye-scene.svg': goldeneyeScene(),
    ...emblems,
  };
  for (const [name, content] of Object.entries(files)) await writeFile(ART + name, content, 'utf8');
  await writeFile(BRAND + 'isotype.svg', isotype(false), 'utf8');
  await writeFile(BRAND + 'isotype-tile.svg', isotype(true), 'utf8');
  await writeFile(BRAND + 'logo-horizontal.svg', horizontal, 'utf8');
  await writeFile(PUB + 'favicon.svg', isotype(true), 'utf8');
  console.log(`Generated ${Object.keys(files).length} art files + brand assets.`);
}
main();
