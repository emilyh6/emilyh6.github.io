import type { Track } from './tracks';

export const SITE = {
  name: 'Emily Hsu',
  github: 'https://github.com/emilyh6',
  linkedin: 'https://www.linkedin.com/in/emily-hsu-dev',
} as const;

export const RESUMES: Record<Track, string> = {
  software: '/resumes/emily-hsu-software.pdf',
  game: '/resumes/emily-hsu-game-dev.pdf',
  web: '/resumes/emily-hsu-web-dev.pdf',
}