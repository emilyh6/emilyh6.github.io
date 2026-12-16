import type { ProjectData } from './schema';
import type { Track } from './tracks';

const TIER_WEIGHT = { feature: 10, secondary: 50, minor: 90 } as const

type Entry = { id: string; data: ProjectData }

export function weightFor(data: ProjectData, track: Track): number {
  return data.trackOverrides[track]?.weight ?? TIER_WEIGHT[data.tier]
}

export function projectsForTrack<T extends Entry>(entries: T[], track: Track): T[] {
  return entries
    .filter((e) => e.data.tracks.includes(track))
    .sort(
      (a, b) =>
        weightFor(a.data, track) - weightFor(b.data, track) ||
        b.data.date.getTime() - a.data.date.getTime() ||
        a.data.title.localeCompare(b.data.title),
    )
}

export function resolveForTrack(data: ProjectData, track: Track) {
  const o = data.trackOverrides[track]
  return {
    blurb: o?.blurb ?? data.summary,
    highlights: o?.highlights ?? data.highlights,
  }
}

export function topStack<T extends { data: ProjectData }>(entries: T[], limit = 6): string[] {
  const counts = new Map<string, number>()
  for (const e of entries) {
    for (const s of new Set(e.data.stack)) counts.set(s, (counts.get(s) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([name]) => name)
}