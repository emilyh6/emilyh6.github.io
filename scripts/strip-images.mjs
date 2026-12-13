import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

for (const file of process.argv.slice(2)) {
  const buf = await sharp(file).toBuffer()
  writeFileSync(file, buf)
  console.log('re-encoded', file)
}