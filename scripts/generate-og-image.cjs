const sharp = require('sharp');

async function createOgImage() {
  const width = 1200;
  const height = 630;

  // Resize portrait to fit in right side
  const portraitBuffer = await sharp('public/portrait.jpg')
    .resize(460, 570, { fit: 'cover', position: 'top' })
    .toBuffer();

  // Create rounded corner mask for portrait
  const portraitMask = Buffer.from(`
    <svg width="460" height="570">
      <rect x="0" y="0" width="460" height="570" rx="20" ry="20" fill="#fff"/>
    </svg>
  `);

  const maskedPortrait = await sharp(portraitBuffer)
    .composite([{ input: portraitMask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  // Background SVG with editorial typography & badge
  const svgOverlay = Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bgGrad" cx="20%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#14171d" />
          <stop offset="100%" stop-color="#090b0e" />
        </radialGradient>
      </defs>

      <rect width="${width}" height="${height}" fill="url(#bgGrad)" />

      <line x1="60" y1="0" x2="60" y2="630" stroke="#1f242c" stroke-width="1" opacity="0.4" />
      <line x1="680" y1="0" x2="680" y2="630" stroke="#1f242c" stroke-width="1" opacity="0.4" />
      <line x1="0" y1="580" x2="1200" y2="580" stroke="#1f242c" stroke-width="1" opacity="0.4" />

      <g transform="translate(80, 60)">
        <rect width="250" height="34" rx="17" fill="#1e293b" stroke="#334155" stroke-width="1" />
        <circle cx="16" cy="17" r="4.5" fill="#10b981" />
        <text x="32" y="22" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="12" font-weight="700" fill="#94a3b8" letter-spacing="1">TDWAS TECHNOLOGIES</text>
      </g>

      <text x="80" y="165" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="52" font-weight="700" fill="#ffffff" letter-spacing="-1.5">Wisdom I. Salami</text>

      <text x="80" y="210" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="22" font-weight="500" fill="#94a3b8" letter-spacing="-0.5">Principal Technology &amp; GRC Consultant</text>

      <g transform="translate(80, 265)">
        <text x="0" y="0" font-family="monospace" font-size="12" font-weight="700" fill="#64748b" letter-spacing="1.5">SPECIALIZATIONS &amp; VERIFIED SYSTEMS</text>
        
        <rect x="0" y="14" width="540" height="36" rx="6" fill="#11141a" stroke="#222731" stroke-width="1" />
        <text x="16" y="37" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="14" font-weight="500" fill="#cbd5e1">Cybersecurity Architecture &amp; Cloudflare Zero Trust</text>

        <rect x="0" y="58" width="540" height="36" rx="6" fill="#11141a" stroke="#222731" stroke-width="1" />
        <text x="16" y="81" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="14" font-weight="500" fill="#cbd5e1">Regulatory GRC (OSFI, NIST, ISO 27001) &amp; KYC/AML</text>

        <rect x="0" y="102" width="540" height="36" rx="6" fill="#11141a" stroke="#222731" stroke-width="1" />
        <text x="16" y="125" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="14" font-weight="500" fill="#cbd5e1">Enterprise Hybrid Cloud (Proxmox VE, Ceph, SCCM)</text>

        <rect x="0" y="146" width="540" height="36" rx="6" fill="#11141a" stroke="#222731" stroke-width="1" />
        <text x="16" y="169" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="14" font-weight="500" fill="#cbd5e1">High-Concurrency Full-Stack AI &amp; Distributed Platforms</text>
      </g>

      <g transform="translate(80, 520)">
        <text x="0" y="0" font-family="monospace" font-size="15" font-weight="700" fill="#e2e8f0">wisdom.tdwas.com</text>
        <text x="210" y="0" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="14" font-weight="400" fill="#64748b">• Greater Toronto Area, Ontario &amp; Remote</text>
      </g>
    </svg>
  `);

  await sharp(svgOverlay)
    .composite([
      {
        input: maskedPortrait,
        top: 30,
        left: 700
      }
    ])
    .jpeg({ quality: 92 })
    .toFile('public/og-image.jpg');

  console.log('og-image.jpg generated successfully!');
}

createOgImage().catch(e => {
  console.error(e);
  process.exit(1);
});
