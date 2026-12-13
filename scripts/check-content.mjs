import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['src/content', 'src/copy']
const hits = []

const walk = (dir) => {
    for (const name of readdirSync(dir)) {
        if (name.startsWith('_')) {
            continue
        }
        const p = join(dir, name)
        if (statSync(p).isDirectory()) {
            walk(p)
        }
        else if (/\.(md|mdx|json|ya?ml)$/.test(name)) {
            readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
                if (/\bTODO\b/.test(line)) hits.push(`${p}:${i + 1}: ${line.trim()}`)
            })
        }
    }
}
roots.forEach(walk)

if (hits.length) {
    console.error('Placeholders remain:\n' + hits.join('\n'))
    process.exit(1);
}
console.log('No placeholders found.')