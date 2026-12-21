/* eslint-disable @typescript-eslint/no-require-imports */
const sharp = require('sharp');

async function createOgImage() {
  const width = 1200;
  const height = 630;

  // Portrait: public/images/hasby-formal.png is 425x531 (4:5)
  const portraitW = 352;
  const portraitH = 440;
  const portraitX = 760;
  const portraitY = 95;

  const portraitResized = await sharp('public/images/hasby-formal.png')
    .resize(portraitW, portraitH, { fit: 'cover' })
    .toBuffer();

  const roundedMask = Buffer.from(
    `<svg width="${portraitW}" height="${portraitH}">
      <rect x="0" y="0" width="${portraitW}" height="${portraitH}" rx="20" fill="#fff"/>
    </svg>`
  );

  const roundedPortrait = await sharp(portraitResized)
    .composite([{ input: roundedMask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const sans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  const mono = "ui-monospace, Consolas, 'Courier New', monospace";

  // Background and text SVG overlay
  const svgOverlay = Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-glow" cx="28%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#111216" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#050607" stop-opacity="1"/>
        </radialGradient>
        <radialGradient id="em-glow" cx="76%" cy="40%" r="52%">
          <stop offset="0%" stop-color="#34d399" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.14)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0.03)"/>
        </linearGradient>
      </defs>

      <!-- Background -->
      <rect width="${width}" height="${height}" fill="#050607"/>
      <rect width="${width}" height="${height}" fill="url(#bg-glow)"/>
      <rect width="${width}" height="${height}" fill="url(#em-glow)"/>

      <!-- Inset Border -->
      <rect x="30" y="30" width="1140" height="570" rx="24" fill="none" stroke="url(#border-grad)" stroke-width="1.5"/>

      <!-- Kicker -->
      <g transform="translate(80, 96)">
        <circle cx="6" cy="12" r="5" fill="#34d399"/>
        <text x="24" y="17" font-family="${mono}" font-size="18" font-weight="600" fill="#b8bebe" letter-spacing="2">VIDEO EDITOR · AI FILMMAKER · DIRECT RESPONSE</text>
      </g>

      <!-- Headline -->
      <text x="80" y="212" font-family="${sans}" font-size="74" font-weight="700" fill="#ffffff" letter-spacing="-2">Crafted like film.</text>
      <text x="80" y="282" font-family="${sans}" font-size="44" font-weight="400" fill="#a1a1aa" letter-spacing="-0.5">Cut to make people</text>
      <text x="80" y="332" font-family="${sans}" font-size="44" font-weight="400" fill="#a1a1aa" letter-spacing="-0.5">stop and act.</text>

      <!-- Status -->
      <g transform="translate(80, 390)">
        <circle cx="6" cy="12" r="5" fill="#34d399"/>
        <text x="24" y="20" font-family="${mono}" font-size="24" fill="#e2e6e5">Open to remote roles</text>
      </g>
      <text x="80" y="448" font-family="${mono}" font-size="20" fill="#b0b7b8">150+ videos · 30+ brands · 3+ years editing</text>

      <!-- URL -->
      <text x="80" y="550" font-family="${mono}" font-size="18" fill="#8b9395">hasby-portfolio.pages.dev</text>

      <!-- Portrait Frame Backdrop -->
      <g transform="translate(${portraitX}, ${portraitY})">
        <rect x="-6" y="-6" width="${portraitW + 12}" height="${portraitH + 12}" rx="26" fill="#111114" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
      </g>
    </svg>
  `);

  // Composite SVG background with rounded portrait
  await sharp(svgOverlay)
    .composite([
      {
        input: roundedPortrait,
        top: portraitY,
        left: portraitX,
      },
    ])
    .png()
    .toFile('public/og-image.png');

  console.log('Successfully created public/og-image.png (v2: video editor & AI filmmaker, no spec ads).');
}

createOgImage().catch(console.error);
