import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';
import { TRACKS, type Track } from './tracks';

type ImageHelper = () => z.ZodType<ImageMetadata>

const track = z.enum(TRACKS)
const httpUrl = z.url({ protocol: /^https?$/ })

const trackOverride = z.object({
  blurb: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  weight: z.number().optional(),
})

export const projectSchema = ({ image }: { image: ImageHelper }) =>
  z
    .object({
      title: z.string(),
      summary: z.string().max(160),
      tracks: z.array(track).min(1),
      primaryTrack: track,
      tier: z.enum(['feature', 'secondary', 'minor']),
      status: z.enum(['complete', 'in-progress', 'in-development']),
      role: z.string(),
      stack: z.array(z.string()).min(1),
      skills: z.array(z.string()).default([]),
      date: z.coerce.date(),
      period: z.string(),
      highlights: z.array(z.string()).default([]),
      disclosure: z.string().optional(),
      cover: z.object({ src: image(), alt: z.string() }).optional(),
      trackOverrides: z
        .object({
          software: trackOverride.optional(),
          game: trackOverride.optional(),
          web: trackOverride.optional(),
        })
        .strict()
        .default({}),
      media: z
        .object({
          demo: httpUrl.optional(),
          video: httpUrl.optional(),
          screenshots: z.array(z.object({ src: image(), alt: z.string() })).optional(),
          demoRatio: z.string().regex(/^\d{1,2} \/ \d{1,2}$/).optional(),
          minWidth: z.enum(['md', 'lg', 'xl']).optional(),
          mouseKeyboardOnly: z.boolean().optional(),
        })
        .optional(),
      links: z
        .object({
          play: httpUrl.optional(),
          repo: httpUrl.optional(),
          writeup: httpUrl.optional(),
          site: httpUrl.optional(),
        })
        .optional(),
    })
    .superRefine((p, ctx) => {
      if (!p.tracks.includes(p.primaryTrack)) {
        ctx.addIssue({
          code: 'custom',
          message: 'primaryTrack must be listed in tracks',
          path: ['primaryTrack'],
        });
      }
      if ((p.media?.minWidth || p.media?.mouseKeyboardOnly) && !p.media.demo) {
        ctx.addIssue({
          code: 'custom',
          message: 'minWidth and mouseKeyboardOnly need media.demo',
          path: ['media'],
        })
      }
      for (const key of Object.keys(p.trackOverrides) as Track[]) {
        if (p.trackOverrides[key] && !p.tracks.includes(key)) {
          ctx.addIssue({
            code: 'custom',
            message: `trackOverrides.${key} is set but the project is not in that track`,
            path: ['trackOverrides', key],
          });
        }
      }
    });

export type ProjectData = z.infer<ReturnType<typeof projectSchema>>;