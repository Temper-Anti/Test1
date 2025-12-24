import sharp from 'sharp';
import { createCanvas } from 'canvas';

const canvas = createCanvas(256, 256);
const ctx = canvas.getContext('2d');

const gradient1 = ctx.createLinearGradient(0, 0, 256, 256);
gradient1.addColorStop(0, '#4facfe');
gradient1.addColorStop(1, '#00f2fe');

ctx.fillStyle = gradient1;
ctx.beginPath();
ctx.roundRect(0, 0, 256, 256, 32);
ctx.fill();

ctx.beginPath();
ctx.arc(128, 128, 60, 0, 2 * Math.PI);
ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
ctx.fill();

const gradient2 = ctx.createLinearGradient(0, 0, 256, 256);
gradient2.addColorStop(0, '#f093fb');
gradient2.addColorStop(1, '#f5576c');

ctx.beginPath();
ctx.arc(128, 128, 40, 0, 2 * Math.PI);
ctx.fillStyle = gradient2;
ctx.fill();

ctx.fillStyle = 'white';
ctx.font = 'bold 36px Arial, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('玉', 128, 128);

const buffer = canvas.toBuffer('image/png');

sharp(buffer)
  .resize(256, 256)
  .toFile('assets/icon.png')
  .then(() => {
    console.log('Icon generated successfully!');
  })
  .catch(err => {
    console.error('Error generating icon:', err);
  });
