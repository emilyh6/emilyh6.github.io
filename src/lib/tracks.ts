export const TRACKS = ['software', 'game', 'web'] as const
export type Track = (typeof TRACKS)[number]
export const DEFAULT_TRACK: Track = 'software'

export const TRACK_LABELS: Record<Track, string> = {
  software: 'Software Developer',
  game: 'Game Developer',
  web: 'Web Developer',
}

export const TRACK_HEADLINES: Record<Track, string> = {
  software: 'Full-stack developer with a backend core: relational schemas, REST APIs, AWS Lambda jobs, and automated tests behind them',
  game: 'Gameplay and systems programmer working in Godot, Unity, and C++/OpenGL: AI, pathfinding, procedural generation, and data-driven design',
  web: 'Web Developer building React and TypeScript interfaces end to end: responsive layouts, data visualization, theming, and the Rest APIs behind them',
}

export const TRACK_FACTS: Record<Track, { value: string; label: string }[]> = {
  software: [
    { value: '10,000+', label: 'users on features shipped at StoryForge' },
    { value: '163', label: 'automated tests on the Dance League platform' },
    { value: '<1 h', label: 'points recalculation on Lambda, after the original service was stopped at 5 h' },
  ],
  game: [
    { value: '4 weeks', label: 'to ship The Paw solo for Bound Jam 2026' },
    { value: '9', label: 'enemy types in The Paw' },
    { value: '10', label: 'people on the team led at UBC Game Dev Club' },
  ],
  web: [
    { value: '10,000+', label: 'users on features shipped at StoryForge' },
    { value: '3', label: 'chart types in the Dance League frontend' },
    { value: '47', label: 'Vitest cases on chart aggregation logic' },
  ],
}

export const TRACK_STACK_HIDDEN: Record<Track, readonly string[]> = {
  software: ["Godot", "GDScript"],
  game: ["TypeScript", "React"],
  web: ["ASP.Net", "EF Core"],
}

export function isStackVisible(track: Track, tech: string): boolean {
  const t = tech.trim().toLowerCase()
  return !TRACK_STACK_HIDDEN[track].some((h) => h.trim().toLowerCase() === t)
}