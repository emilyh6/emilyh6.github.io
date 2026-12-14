import { describe, it, expect } from 'vitest';
import { projectSchema } from '../src/lib/schema';
import { projectsForTrack, resolveForTrack, topStack } from '../src/lib/projects';
import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';

const schema = projectSchema({ image: () => z.custom<ImageMetadata>() });

const base = {
  title: 'A', summary: 'sum', tracks: ['software'], primaryTrack: 'software',
  tier: 'feature', status: 'complete', role: 'r', stack: ['x'],
  date: '2026-01-01', period: 'Spring 2026',
}
const make = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  data: schema.parse({ ...base, title: id, ...over }),
})

describe('projectsForTrack', () => {
  it('filters by track', () => {
    const out = projectsForTrack(
      [make('a'), make('b', { tracks: ['web'], primaryTrack: 'web' })],
      'web',
    )
    expect(out.map((e) => e.id)).toEqual(['b']);
  })

  it('orders by tier', () => {
    const out = projectsForTrack(
      [make('min', { tier: 'minor' }), make('feat'), make('sec', { tier: 'secondary' })],
      'software',
    )
    expect(out.map((e) => e.id)).toEqual(['feat', 'sec', 'min']);
  })

  it('lets a track weight override the tier', () => {
    const out = projectsForTrack(
      [make('feat'), make('min', { tier: 'minor', trackOverrides: { software: { weight: 1 } } })],
      'software',
    );
    expect(out[0].id).toBe('min');
  });

  it('breaks ties by newest date, then does not mutate input', () => {
    const input = [make('old', { date: '2024-01-01' }), make('new', { date: '2026-01-01' })]
    const out = projectsForTrack(input, 'software')
    expect(out.map((e) => e.id)).toEqual(['new', 'old'])
    expect(input.map((e) => e.id)).toEqual(['old', 'new'])
  })

  it('ranks stack entries by how many projects use them', () => {
    const entries = [make('a', { stack: ['React', 'C#'] }), make('b', { stack: ['React'] })]
    expect(topStack(entries, 2)).toEqual(['React', 'C#'])
  });
})

describe('resolveForTrack', () => {
  it('falls back to defaults and applies overrides', () => {
    const { data } = make('a', {
      tracks: ['software', 'web'],
      highlights: ['h'],
      trackOverrides: { web: { blurb: 'web blurb' } },
    })
    expect(resolveForTrack(data, 'software')).toEqual({ blurb: 'sum', highlights: ['h'] })
    expect(resolveForTrack(data, 'web').blurb).toBe('web blurb')
  })
})

describe('projectSchema', () => {
  it('rejects primaryTrack outside tracks', () => {
    expect(schema.safeParse({ ...base, primaryTrack: 'web' }).success).toBe(false)
  })
  it('rejects an override for a track the project is not in', () => {
    expect(
      schema.safeParse({ ...base, trackOverrides: { web: { weight: 1 } } }).success,
    ).toBe(false)
  })
  it('rejects unknown override keys', () => {
    expect(
      schema.safeParse({ ...base, trackOverrides: { qa: { weight: 1 } } }).success,
    ).toBe(false)
  })
  it('requires alt text when a cover is present', () => {
    const cover = { src: {} };
    expect(schema.safeParse({ ...base, cover }).success).toBe(false);
    expect(schema.safeParse({ ...base, cover: { ...cover, alt: 'x' } }).success).toBe(true)
  })
  it('caps summary length', () => {
    expect(schema.safeParse({ ...base, summary: 'x'.repeat(161) }).success).toBe(false)
  })
  it('accepts the demo requirement flags', () => {
    const media = { demo: 'https://example.com/x/', minWidth: 'md', mouseKeyboardOnly: true }
    expect(schema.safeParse({ ...base, media }).success).toBe(true)
  })
  it('rejects requirement flags without a demo', () => {
    expect(schema.safeParse({ ...base, media: { minWidth: 'md' } }).success).toBe(false)
  })
})
