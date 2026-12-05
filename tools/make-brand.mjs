// Génère les icônes du site et l'image de partage (og.jpg) à partir du logo de l'application (PNG 512 px).
// Usage : npm run brand (lit ../GreenBoard/src/InfiniteCanvas.App/Assets/GreenBoard.png). Résultats commités.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const src = process.argv[2];
if (!src) throw new Error('Chemin du logo PNG attendu');
await mkdir('public/brand', { recursive: true });
for (const s of [32, 180, 512]) await sharp(src).resize(s, s).png().toFile(`public/brand/icon-${s}.png`);
await sharp(src).resize(32, 32).png().toFile('public/favicon.png');

const icon = await sharp(src).resize(220, 220).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#8B5E3C"/>
<rect x="22" y="22" width="1156" height="586" rx="6" fill="#23443A"/>
<text x="330" y="300" font-family="Segoe Print, Caveat, cursive" font-size="92" fill="#F4F6EF">GreenBoard</text>
<text x="334" y="372" font-family="Segoe UI, Arial, sans-serif" font-size="34" fill="#DCE5DF">Le tableau infini de l'enseignant, pour Windows</text>
<rect x="334" y="410" width="120" height="14" rx="3" fill="#F2A93B"/></svg>`;
await sharp(Buffer.from(svg)).composite([{ input: icon, left: 80, top: 205 }]).jpeg({ quality: 86 }).toFile('public/og.jpg');
console.log('brand ok');
