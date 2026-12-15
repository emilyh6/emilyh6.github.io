import { describe, it, expect } from 'vitest';
import { buildSection } from '../src/lib/rehype-sections.mjs';

const el = (tagName: string, children: any[] = [], properties: any = {}) =>
  ({ type: 'element', tagName, properties, children })
const text = (value: string) => ({ type: 'text', value })
const p = (t: string) => el('p', [text(t)])
const img = (src: string) => el('p', [el('img', [], { src, alt: src })])
const mediaOf = (s: any) => s.children.filter((c: any) => c.properties?.className?.includes('wu-media'))

describe('buildSection', () => {
  it('leaves text-only sections unflagged', () => {
    const s = buildSection(el('h2'), [p('a'), text('\n'), p('b')])
    expect(s.properties.dataMedia).toBeUndefined()
  })

  it('places each image group beside the block above it', () => {
    const s = buildSection(el('h2'), [p('1'), img('a'), p('2'), p('3'), img('b'), img('c'), p('4')])
    const media = mediaOf(s)
    expect(s.properties.dataMedia).toBe('')
    expect(media).toHaveLength(2)
    expect(media[0].properties.style).toBe('--row-start: 2; --row-span: 2')
    expect(media[1].properties.style).toBe('--row-start: 4; --row-span: 2')
    expect(media[1].children).toHaveLength(2)
  })

  it('puts an image directly after the heading on the first row', () => {
    const s = buildSection(el('h2'), [img('a'), p('1')])
    expect(mediaOf(s)[0].properties.style).toBe('--row-start: 1; --row-span: 2')
  })
})