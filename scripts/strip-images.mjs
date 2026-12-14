import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const supportedExtensions = new Set([
  '.jpg', '.jpeg', '.png', '.webp', '.tiff', '.avif'
]);

async function getFiles(input) {
  const stat = await import('node:fs/promises').then(fs => fs.stat(input));

  if (stat.isFile()) {
    return [input];
  }

  if (stat.isDirectory()) {
    const entries = await readdir(input, {
      withFileTypes: true,
      recursive: true
    });

    return entries
      .filter(entry =>
        entry.isFile() &&
        supportedExtensions.has(path.extname(entry.name).toLowerCase())
      )
      .map(entry => path.join(entry.parentPath, entry.name));
  }

  return [];
}

for (const input of process.argv.slice(2)) {
  const files = await getFiles(input);

  for (const file of files) {
    try {
      const buf = await sharp(file).toBuffer();
      writeFileSync(file, buf);
      console.log('re-encoded', file);
    } catch (err) {
      console.error('failed', file, err.message);
    }
  }
}