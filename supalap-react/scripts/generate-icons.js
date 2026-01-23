/**
 * Generate PWA Icons
 * 
 * Usage: node scripts/generate-icons.js
 * Requirements: npm install canvas
 */

import fs from 'fs';
import path from 'path';
import { createCanvas, loadImage } from 'canvas';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Default "MB" Logo SVG (Minimalist Block) as fallback if no file provided
const DEFAULT_SVG = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#000000"/>
  <rect x="156" y="156" width="200" height="200" fill="#FFFFFF"/>
  <circle cx="256" cy="256" r="50" fill="#000000"/>
</svg>
`;

const SIZES = [
    { size: 64, name: 'favicon' }, // Used for .ico generation context usually
    { size: 192, name: 'pwa-192x192' },
    { size: 512, name: 'pwa-512x512' },
    { size: 180, name: 'apple-touch-icon' },
    { size: 512, name: 'maskable-icon-512x512', maskable: true }
];

// iOS Splash Screens (Subset of common ones)
const IOS_SPLASH = [
    { w: 1290, h: 2796, name: 'apple-splash-1290-2796' }, // iPhone 15 Pro Max
    { w: 1170, h: 2532, name: 'apple-splash-1170-2532' }, // iPhone 13/14
    { w: 1668, h: 2388, name: 'apple-splash-1668-2388' }, // iPad Pro 11
];

// Ensure output dir
const OUTPUT_DIR = path.join(process.cwd(), 'public', 'icons');
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function generate() {
    console.log('Generating Icons...');

    // In a real scenario, read from file. Here we buffer the string.
    const img = await loadImage('data:image/svg+xml;base64,' + Buffer.from(DEFAULT_SVG).toString('base64'));

    for (const spec of SIZES) {
        const canvas = createCanvas(spec.size, spec.size);
        const ctx = canvas.getContext('2d');

        // Background
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, spec.size, spec.size);

        // Draw Logo Centered
        const scale = spec.maskable ? 0.6 : 0.8;
        const drawSize = spec.size * scale;
        const offset = (spec.size - drawSize) / 2;

        ctx.drawImage(img, offset, offset, drawSize, drawSize);

        const buffer = canvas.toBuffer('image/png');
        const filename = `${spec.name}.png`;
        fs.writeFileSync(path.join(OUTPUT_DIR, filename), buffer);
        console.log(`Created ${filename}`);
    }

    console.log('Generating Splash Screens...');
    for (const spec of IOS_SPLASH) {
        const canvas = createCanvas(spec.w, spec.h);
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, spec.w, spec.h);

        // Logo size - relative
        const logoSize = Math.min(spec.w, spec.h) * 0.3;
        const x = (spec.w - logoSize) / 2;
        const y = (spec.h - logoSize) / 2;

        ctx.drawImage(img, x, y, logoSize, logoSize);

        const filename = `${spec.name}.png`;
        const splashBuffer = canvas.toBuffer('image/png');
        fs.writeFileSync(path.join(OUTPUT_DIR, filename), splashBuffer);
        console.log(`Created ${filename}`);
    }
}

generate().catch(console.error);
