export const TRACKS = ['software', 'game-dev', 'web'] as const
export type Track = (typeof TRACKS)[number]
export const DEFAULT_TRACK: Track = 'software'

export const TRACK_LABELS: Record<Track, string> = {
  software: 'Software',
  'game-dev': 'Game Development',
  web: 'Web',
};