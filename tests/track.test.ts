import { describe, it, expect } from 'vitest';
import { TRACKS, TRACK_FACTS, TRACK_HEADLINES } from '../src/lib/tracks';

describe('TRACK_HEADLINES', () => {
  it('has a written headline for every track', () => {
    for (const t of TRACKS) {
      expect(TRACK_HEADLINES[t].trim(), t).not.toBe('')
      expect(TRACK_HEADLINES[t], t).not.toBe('TODO')
    }
  })
})

describe('TRACK_FACTS', () => {
  it('facts have a value and a label', () => {
    for (const t of TRACKS) {
      for (const fact of TRACK_FACTS[t]) {
        expect(fact.value.trim(), t).not.toBe('')
        expect(fact.label.trim(), t).not.toBe('')
      }
    }
  })
})