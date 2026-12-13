import { readdirSync } from 'node:fs';
import { TRACKS } from '../src/lib/tracks';

const projects = readdirSync('src/content/projects')
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => `/projects/${f.replace(/\.md$/, '')}/`)

export const PAGES = [
    '/',
    ...TRACKS.map((t) => `/${t}/`),
    '/about/',
    '/resume/',
    ...projects,
    '/404.html',
]