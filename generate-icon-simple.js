import sharp from 'sharp';

const gradient1 = {
  create: {
    background: {
      r: 79, g: 172, b: 254,
    }
  }
};

const svg = `
<svg width="256" height="256" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#4facfe;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#00f2fe;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f093fb;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#f5576c;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="32" fill="url(#grad1)"/>
  <circle cx="128" cy="128" r="60" fill="white" opacity="0.9"/>
  <circle cx="128" cy="128" r="40" fill="url(#grad2)"/>
  <text x="128" y="140" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="white" text-anchor="middle">玉</text>
</svg>
`;

sharp(Buffer.from(svg))
  .resize(256, 256)
  .png()
  .toFile('assets/icon.png')
  .then(() => {
    console.log('Icon generated successfully!');
  })
  .catch(err => {
    console.error('Error generating icon:', err);
  });
