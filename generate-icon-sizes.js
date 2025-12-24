import sharp from 'sharp';

sharp('assets/icon.png')
  .resize(256, 256)
  .toFile('assets/icon-256.png')
  .then(() => {
    return sharp('assets/icon.png').resize(128, 128).toFile('assets/icon-128.png');
  })
  .then(() => {
    return sharp('assets/icon.png').resize(64, 64).toFile('assets/icon-64.png');
  })
  .then(() => {
    return sharp('assets/icon.png').resize(48, 48).toFile('assets/icon-48.png');
  })
  .then(() => {
    return sharp('assets/icon.png').resize(32, 32).toFile('assets/icon-32.png');
  })
  .then(() => {
    return sharp('assets/icon.png').resize(16, 16).toFile('assets/icon-16.png');
  })
  .then(() => {
    console.log('Icon sizes generated successfully!');
  })
  .catch(err => {
    console.error('Error generating icon sizes:', err);
  });
