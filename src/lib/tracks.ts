export const TRACKS = ['software', 'game-dev', 'web'] as const
export type Track = (typeof TRACKS)[number]
export const DEFAULT_TRACK: Track = 'software'