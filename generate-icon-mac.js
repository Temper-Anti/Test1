import sharp from 'sharp';

sharp('assets/icon.png')
  .resize(512, 512)
  .toFile('assets/icon-512.png')
  .then(() => {
    console.log('512x512 icon generated successfully for macOS!');
  })
  .catch(err => {
    console.error('Error generating 512x512 icon:', err);
  });
