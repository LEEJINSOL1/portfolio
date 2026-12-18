import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('포트폴리오_내가했던_프로젝트');
const OUT_DIR = path.resolve('public/projects');

fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Generates a studio gradient background SVG with subtle grid & radial glow.
 */
function createStudioBackdropSvg(width, height, accentHex, secondaryHex) {
  return Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#09090b"/>
          <stop offset="50%" stop-color="#111118"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <radialGradient id="glow1" cx="25%" cy="20%" r="60%">
          <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${accentHex}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glow2" cx="80%" cy="85%" r="55%">
          <stop offset="0%" stop-color="${secondaryHex}" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="${secondaryHex}" stop-opacity="0"/>
        </radialGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.035)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <rect width="100%" height="100%" fill="url(#grid)"/>
      <rect width="100%" height="100%" fill="url(#glow1)"/>
      <rect width="100%" height="100%" fill="url(#glow2)"/>
    </svg>
  `);
}

/**
 * Wraps a desktop/web screenshot inside a sleek macOS browser frame on a 1600x1000 studio canvas.
 */
async function createDesktopMockup(inputPath, outName, accentHex, secondaryHex, urlLabel) {
  const W = 1600;
  const H = 1000;
  const frameW = 1360;
  const frameH = 820;
  const topBarH = 44;
  const contentH = frameH - topBarH;
  const left = Math.round((W - frameW) / 2);
  const top = Math.round((H - frameH) / 2);

  // Resize screenshot to fit inside browser content area
  const resized = await sharp(inputPath)
    .resize(frameW, contentH, { fit: 'cover', position: 'top' })
    .png()
    .toBuffer();

  // Browser window chrome SVG (top bar + rounded bottom mask)
  const chromeSvg = Buffer.from(`
    <svg width="${frameW}" height="${frameH}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${frameW}" height="${frameH}" rx="18" ry="18" fill="#18181b" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
      <rect x="0" y="0" width="${frameW}" height="${topBarH}" rx="18" ry="18" fill="#202026"/>
      <rect x="0" y="22" width="${frameW}" height="22" fill="#202026"/>
      <line x1="0" y1="${topBarH}" x2="${frameW}" y2="${topBarH}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <circle cx="24" cy="22" r="6" fill="#ff5f57"/>
      <circle cx="44" cy="22" r="6" fill="#febc2e"/>
      <circle cx="64" cy="22" r="6" fill="#28c840"/>
      <rect x="440" y="10" width="480" height="24" rx="7" fill="rgba(255,255,255,0.06)"/>
      <text x="680" y="26" font-family="sans-serif" font-size="12" fill="rgba(255,255,255,0.45)" text-anchor="middle">${urlLabel}</text>
    </svg>
  `);

  // Mask for bottom rounded corners of screenshot
  const maskSvg = Buffer.from(`
    <svg width="${frameW}" height="${contentH}" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 H ${frameW} V ${contentH - 18} Q ${frameW} ${contentH} ${frameW - 18} ${contentH} H 18 Q 0 ${contentH} 0 ${contentH - 18} Z" fill="white"/>
    </svg>
  `);

  const maskedShot = await sharp(resized)
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer();

  // Subtle shadow behind frame
  const shadowSvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="28"/>
        </filter>
      </defs>
      <rect x="${left + 10}" y="${top + 24}" width="${frameW - 20}" height="${frameH}" rx="22" fill="rgba(0,0,0,0.75)" filter="url(#blur)"/>
    </svg>
  `);

  await sharp(createStudioBackdropSvg(W, H, accentHex, secondaryHex))
    .composite([
      { input: shadowSvg, top: 0, left: 0 },
      { input: chromeSvg, top, left },
      { input: maskedShot, top: top + topBarH, left },
    ])
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, outName));
}

/**
 * Places 1 or 2 mobile/portrait screenshots in sleek phone cards on a 1600x1000 studio canvas.
 */
async function createMobileShowcaseMockup(imagePaths, outName, accentHex, secondaryHex) {
  const W = 1600;
  const H = 1000;
  const composites = [];

  if (imagePaths.length === 1) {
    const cardW = 430;
    const cardH = 860;
    const left = Math.round((W - cardW) / 2);
    const top = Math.round((H - cardH) / 2);

    const shot = await sharp(imagePaths[0])
      .resize(cardW - 16, cardH - 16, { fit: 'cover', position: 'top' })
      .png()
      .toBuffer();

    const maskSvg = Buffer.from(`
      <svg width="${cardW - 16}" height="${cardH - 16}">
        <rect width="${cardW - 16}" height="${cardH - 16}" rx="34" ry="34" fill="white"/>
      </svg>
    `);
    const masked = await sharp(shot).composite([{ input: maskSvg, blend: 'dest-in' }]).png().toBuffer();

    const bezelSvg = Buffer.from(`
      <svg width="${cardW}" height="${cardH}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="${cardW}" height="${cardH}" rx="42" ry="42" fill="#18181b" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
      </svg>
    `);

    const shadowSvg = Buffer.from(`
      <svg width="${W}" height="${H}">
        <defs><filter id="b"><feGaussianBlur stdDeviation="28"/></filter></defs>
        <rect x="${left}" y="${top + 24}" width="${cardW}" height="${cardH}" rx="42" fill="rgba(0,0,0,0.75)" filter="url(#b)"/>
      </svg>
    `);

    composites.push(
      { input: shadowSvg, top: 0, left: 0 },
      { input: bezelSvg, top, left },
      { input: masked, top: top + 8, left: left + 8 },
    );
  } else {
    // 2 mobile screens side by side
    const cardW = 390;
    const cardH = 790;
    const gap = 72;
    const totalW = cardW * 2 + gap;
    const startLeft = Math.round((W - totalW) / 2);

    const offsets = [
      { left: startLeft, top: Math.round((H - cardH) / 2) - 20 },
      { left: startLeft + cardW + gap, top: Math.round((H - cardH) / 2) + 25 },
    ];

    for (let i = 0; i < 2; i++) {
      const { left, top } = offsets[i];
      const shot = await sharp(imagePaths[i])
        .resize(cardW - 14, cardH - 14, { fit: 'cover', position: 'top' })
        .png()
        .toBuffer();

      const maskSvg = Buffer.from(`
        <svg width="${cardW - 14}" height="${cardH - 14}">
          <rect width="${cardW - 14}" height="${cardH - 14}" rx="32" ry="32" fill="white"/>
        </svg>
      `);
      const masked = await sharp(shot).composite([{ input: maskSvg, blend: 'dest-in' }]).png().toBuffer();

      const bezelSvg = Buffer.from(`
        <svg width="${cardW}" height="${cardH}" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="${cardW}" height="${cardH}" rx="38" ry="38" fill="#18181b" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
        </svg>
      `);

      const shadowSvg = Buffer.from(`
        <svg width="${W}" height="${H}">
          <defs><filter id="b${i}"><feGaussianBlur stdDeviation="24"/></filter></defs>
          <rect x="${left}" y="${top + 22}" width="${cardW}" height="${cardH}" rx="38" fill="rgba(0,0,0,0.75)" filter="url(#b${i})"/>
        </svg>
      `);

      composites.push(
        { input: shadowSvg, top: 0, left: 0 },
        { input: bezelSvg, top, left },
        { input: masked, top: top + 7, left: left + 7 },
      );
    }
  }

  await sharp(createStudioBackdropSvg(W, H, accentHex, secondaryHex))
    .composite(composites)
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, outName));
}

/**
 * Optimizes a raw screenshot into clean WebP for the detail gallery modal.
 */
async function optimizeRaw(inputPath, outName, maxWidth = 1400) {
  await sharp(inputPath)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(path.join(OUT_DIR, outName));
}

async function main() {
  console.log('Processing studio mockups & optimizing assets...');

  // 1. Studio Cover Mockups (1600x1000 WebP)
  await createDesktopMockup(
    path.join(SRC_DIR, 'FlopDid기반_플랫폼.png'),
    'cover-flopdid.webp',
    '#6366f1',
    '#3b82f6',
    'technocore.network / did-platform'
  );

  await createDesktopMockup(
    path.join(SRC_DIR, '수수료환급플랫폼2.png'),
    'cover-tethermonster.webp',
    '#f97316',
    '#a855f7',
    'tethermonster.io'
  );

  await createDesktopMockup(
    path.join(SRC_DIR, '온체인거래매칭엔진1.png'),
    'cover-onchain-dex.webp',
    '#10b981',
    '#0ea5e9',
    'dex-matching-engine.app'
  );

  await createDesktopMockup(
    path.join(SRC_DIR, '미래산업기업페이지.png'),
    'cover-mirae.webp',
    '#0284c7',
    '#64748b',
    'mirae-rental.co.kr'
  );

  await createMobileShowcaseMockup(
    [path.join(SRC_DIR, 'ai가격측정앱1.png'), path.join(SRC_DIR, '모든문서편집기_앱.png')],
    'cover-ai-scanner-single.webp', // placeholder check below
    '#2563eb',
    '#4f46e5'
  );

  // Better: individual mobile showcases!
  await createMobileShowcaseMockup(
    [path.join(SRC_DIR, 'ai가격측정앱1.png')],
    'cover-ai-scanner.webp',
    '#2563eb',
    '#6366f1'
  );

  await createMobileShowcaseMockup(
    [path.join(SRC_DIR, '모든문서편집기_앱.png'), path.join(SRC_DIR, '모든문서편집기_앱2.webp')],
    'cover-all-docs.webp',
    '#2563eb',
    '#ef4444'
  );

  await createMobileShowcaseMockup(
    [path.join(SRC_DIR, '주식워치연동앱1.webp')],
    'cover-watch-stock.webp',
    '#8b5cf6',
    '#ec4899'
  );

  await createMobileShowcaseMockup(
    ['/tmp/tiff_preview/helpcar1.png', '/tmp/tiff_preview/helpcar2.png'],
    'cover-helpcar.webp',
    '#2563eb',
    '#06b6d4'
  );

  // Remove unused temp file if created
  const unused = path.join(OUT_DIR, 'cover-ai-scanner-single.webp');
  if (fs.existsSync(unused)) fs.unlinkSync(unused);

  // 2. Optimized raw screenshots for detail modal gallery
  await optimizeRaw(path.join(SRC_DIR, 'FlopDid기반_플랫폼.png'), 'raw-flopdid-1.webp');
  await optimizeRaw(path.join(SRC_DIR, 'ai가격측정앱1.png'), 'raw-ai-1.webp');
  await optimizeRaw(path.join(SRC_DIR, 'ai가격측정앱2.png'), 'raw-ai-2.webp');
  await optimizeRaw(path.join(SRC_DIR, '모든문서편집기_앱.png'), 'raw-docs-1.webp');
  await optimizeRaw(path.join(SRC_DIR, '모든문서편집기_앱2.webp'), 'raw-docs-2.webp');
  await optimizeRaw(path.join(SRC_DIR, '모든문서편집기_앱3.png'), 'raw-docs-3.webp');
  await optimizeRaw(path.join(SRC_DIR, '미래산업기업페이지.png'), 'raw-mirae-1.webp');
  await optimizeRaw(path.join(SRC_DIR, '수수료환급플랫폼2.png'), 'raw-tether-1.webp');
  await optimizeRaw(path.join(SRC_DIR, '수수료환급플랫폼1.png'), 'raw-tether-2.webp');
  await optimizeRaw(path.join(SRC_DIR, '온체인거래매칭엔진1.png'), 'raw-dex-1.webp');
  await optimizeRaw(path.join(SRC_DIR, '주식워치연동앱2.png'), 'raw-stock-1.webp');
  await optimizeRaw(path.join(SRC_DIR, '주식워치연동앱1.webp'), 'raw-stock-2.webp');
  await optimizeRaw('/tmp/tiff_preview/helpcar1.png', 'raw-helpcar-1.webp');
  await optimizeRaw('/tmp/tiff_preview/helpcar2.png', 'raw-helpcar-2.webp');

  console.log('Done! Generated files in public/projects:');
  console.log(fs.readdirSync(OUT_DIR));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
