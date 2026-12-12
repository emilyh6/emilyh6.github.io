export const TRACKS = ['software', 'game', 'web'] as const
export type Track = (typeof TRACKS)[number]
export const DEFAULT_TRACK: Track = 'software'

export const TRACK_LABELS: Record<Track, string> = {
  software: 'Software',
  game: 'Game Development',
  web: 'Web',
};