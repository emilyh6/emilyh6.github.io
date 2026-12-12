import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { RESUMES, SITE } from '../src/lib/site';

describe('RESUMES', () => {
  it('points at files that exist in public/', () => {
    for (const [track, path] of Object.entries(RESUMES)) {
      expect(existsSync(join('public', path)), `${track}: ${path}`).toBe(true)
    }
  })
})

describe('SITE', () => {
  it('uses https for profile links', () => {
    expect(SITE.github.startsWith('https://')).toBe(true)
    expect(SITE.linkedin.startsWith('https://')).toBe(true)
  })
})

describe('share assets', () => {
  it('has the default share image and favicon', () => {
    expect(existsSync(join('src/assets/og/default.png'))).toBe(true)
    expect(existsSync(join('public/favicon.svg'))).toBe(true)
  })
})