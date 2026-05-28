// Generates elegant, on-palette SVG placeholders for the ÉCRU store.
// Run: node scripts/gen-images.mjs
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', 'public', 'images');

const TONE = {
  warmWhite: '#FAF8F5',
  cream: '#F4EEE6',
  sand: '#E8E0D5',
  taupeSoft: '#C4B8A8',
  taupe: '#A89B89',
  stone: '#9A8F7E',
  deep: '#8A7E6D',
  char: '#3A352F',
  choc: '#4A3F35',
  camel: '#B89A6E',
  ink: '#2B2724',
};

// Seeded PRNG so output is deterministic per name.
function hash(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function mix(a, b, t) {
  const pa = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
  const pb = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
  const r = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return '#' + r.map((v) => v.toString(16).padStart(2, '0')).join('');
}

// Build a soft draped "garment" composition.
function compose({ w, h, c1, c2, accent, seed, kind }) {
  const rnd = hash(seed);
  const cx = w * (0.42 + rnd() * 0.16);
  const angle = -8 + rnd() * 16;
  const folds = [];
  const foldCount = 3 + Math.floor(rnd() * 3);
  const subjectW = w * (0.36 + rnd() * 0.1);
  const subjectTop = h * (0.12 + rnd() * 0.06);
  const subjectBottom = h * (0.92 + rnd() * 0.04);

  // central soft subject silhouette (shoulders -> hem)
  const sx = cx - subjectW / 2;
  const ex = cx + subjectW / 2;
  const shoulder = subjectTop + h * 0.05;
  const subject = `
    <path d="
      M ${sx} ${subjectBottom}
      C ${sx - w * 0.02} ${h * 0.5}, ${sx + w * 0.01} ${shoulder + h * 0.04}, ${cx - subjectW * 0.34} ${shoulder}
      C ${cx - subjectW * 0.18} ${subjectTop}, ${cx + subjectW * 0.18} ${subjectTop}, ${cx + subjectW * 0.34} ${shoulder}
      C ${ex - w * 0.01} ${shoulder + h * 0.04}, ${ex + w * 0.02} ${h * 0.5}, ${ex} ${subjectBottom}
      Z"
      fill="${mix(c2, accent, 0.5)}" opacity="0.55"/>`;

  for (let i = 0; i < foldCount; i++) {
    const fx = sx + (subjectW / (foldCount + 1)) * (i + 1) + (rnd() - 0.5) * w * 0.02;
    const sway = (rnd() - 0.5) * w * 0.05;
    folds.push(`
      <path d="M ${fx} ${shoulder + h * 0.06}
        C ${fx + sway} ${h * 0.45}, ${fx - sway} ${h * 0.7}, ${fx + sway * 0.5} ${subjectBottom}"
        stroke="${mix(accent, TONE.ink, 0.18)}" stroke-width="${1 + rnd() * 1.4}"
        fill="none" opacity="0.16" stroke-linecap="round"/>`);
  }

  // a couple of soft ambient blobs for depth
  const blobs = `
    <circle cx="${w * (0.2 + rnd() * 0.1)}" cy="${h * (0.26 + rnd() * 0.1)}" r="${w * 0.26}"
      fill="${mix(c1, TONE.warmWhite, 0.5)}" opacity="0.4" filter="url(#soft)"/>
    <circle cx="${w * (0.82 - rnd() * 0.1)}" cy="${h * (0.74 - rnd() * 0.1)}" r="${w * 0.3}"
      fill="${mix(c2, accent, 0.4)}" opacity="0.28" filter="url(#soft)"/>`;

  return `
    <g transform="rotate(${angle} ${cx} ${h / 2})">
      ${blobs}
      <g filter="url(#soft2)">${subject}</g>
      ${folds.join('')}
    </g>`;
}

function svgDoc({ w, h, c1, c2, accent, seed, kind = 'product' }) {
  const inset = Math.round(Math.min(w, h) * 0.045);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="${Math.round(w * 0.06)}"/>
    </filter>
    <filter id="soft2" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="${Math.round(w * 0.012)}"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  ${compose({ w, h, c1, c2, accent, seed, kind })}
  <rect width="${w}" height="${h}" filter="url(#grain)"/>
  <rect x="${inset}" y="${inset}" width="${w - inset * 2}" height="${h - inset * 2}"
    fill="none" stroke="${TONE.warmWhite}" stroke-opacity="0.5" stroke-width="1"/>
</svg>`;
}

// product slug -> [tone1, tone2, accent], image count
const PRODUCTS = {
  'palto-camel': [TONE.camel, mix(TONE.camel, TONE.deep, 0.4), TONE.deep, 3],
  'trench-sahara': [TONE.sand, TONE.taupeSoft, TONE.stone, 3],
  'sviter-dune': [TONE.cream, TONE.taupeSoft, TONE.taupe, 3],
  'vodolazka-merino': [TONE.taupe, TONE.deep, TONE.char, 3],
  'kardigan-soft': [TONE.sand, TONE.cream, TONE.taupe, 3],
  'zhaket-linea': [TONE.taupe, TONE.stone, TONE.char, 3],
  'bryuki-fluid': [TONE.stone, TONE.deep, TONE.char, 3],
  'zhilet-tailoring': [mix(TONE.taupe, TONE.char, 0.3), TONE.char, TONE.ink, 3],
  'bluza-ivory': [TONE.warmWhite, TONE.cream, TONE.taupeSoft, 3],
  'rubashka-oversize': [TONE.warmWhite, TONE.sand, TONE.taupeSoft, 3],
  'plate-slip': [TONE.sand, TONE.taupe, TONE.stone, 3],
  'sumka-tote': [TONE.camel, TONE.choc, TONE.choc, 2],
  'sharf-cashmere': [TONE.cream, TONE.taupe, TONE.deep, 2],
  'remen-leather': [TONE.choc, TONE.camel, TONE.ink, 2],
};

const CATEGORIES = {
  outerwear: [TONE.camel, TONE.deep, TONE.char],
  knitwear: [TONE.cream, TONE.taupe, TONE.deep],
  tailoring: [TONE.taupe, TONE.char, TONE.ink],
  essentials: [TONE.warmWhite, TONE.sand, TONE.taupeSoft],
  accessories: [TONE.camel, TONE.choc, TONE.deep],
};

async function main() {
  await rm(ROOT, { recursive: true, force: true });
  await mkdir(ROOT, { recursive: true });

  // products
  for (const [slug, [c1, c2, accent, count]] of Object.entries(PRODUCTS)) {
    const dir = join(ROOT, 'products', slug);
    await mkdir(dir, { recursive: true });
    for (let i = 1; i <= count; i++) {
      const doc = svgDoc({ w: 1000, h: 1250, c1, c2, accent, seed: `${slug}-${i}` });
      await writeFile(join(dir, `${i}.svg`), doc, 'utf8');
    }
  }

  // categories
  const catDir = join(ROOT, 'categories');
  await mkdir(catDir, { recursive: true });
  for (const [slug, [c1, c2, accent]] of Object.entries(CATEGORIES)) {
    const doc = svgDoc({ w: 900, h: 1150, c1, c2, accent, seed: `cat-${slug}` });
    await writeFile(join(catDir, `${slug}.svg`), doc, 'utf8');
  }

  // hero (wide)
  await writeFile(
    join(ROOT, 'hero.svg'),
    svgDoc({ w: 2200, h: 1400, c1: TONE.sand, c2: mix(TONE.taupeSoft, TONE.deep, 0.3), accent: TONE.stone, seed: 'hero-main' }),
    'utf8',
  );
  await writeFile(
    join(ROOT, 'hero-mobile.svg'),
    svgDoc({ w: 1080, h: 1500, c1: TONE.sand, c2: mix(TONE.taupeSoft, TONE.deep, 0.3), accent: TONE.stone, seed: 'hero-main' }),
    'utf8',
  );

  // about
  await writeFile(
    join(ROOT, 'about-1.svg'),
    svgDoc({ w: 1200, h: 1500, c1: TONE.cream, c2: TONE.taupeSoft, accent: TONE.taupe, seed: 'about-atelier' }),
    'utf8',
  );
  await writeFile(
    join(ROOT, 'about-2.svg'),
    svgDoc({ w: 1200, h: 900, c1: TONE.sand, c2: TONE.taupe, accent: TONE.deep, seed: 'about-detail' }),
    'utf8',
  );

  // editorial banner for home
  await writeFile(
    join(ROOT, 'editorial.svg'),
    svgDoc({ w: 2000, h: 1300, c1: TONE.taupeSoft, c2: TONE.deep, accent: TONE.stone, seed: 'editorial-1' }),
    'utf8',
  );

  // og image
  await writeFile(
    join(ROOT, 'og.svg'),
    svgDoc({ w: 1200, h: 630, c1: TONE.sand, c2: TONE.taupe, accent: TONE.deep, seed: 'og' }),
    'utf8',
  );

  console.log('Generated placeholder images in public/images');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
