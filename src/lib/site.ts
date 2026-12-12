import type { Track } from './tracks';

export const SITE = {
  name: 'Emily Hsu',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL as string | undefined,
  github: 'https://github.com/emilyh6',
  linkedin: 'https://www.linkedin.com/in/emily-hsu-dev',
  source: "https://github.com/emilyh6/emilyh6.github.io"
} as const;

export const RESUMES: Record<Track, string> = {
  software: '/resumes/emily-hsu-software.pdf',
  game: '/resumes/emily-hsu-game-dev.pdf',
  web: '/resumes/emily-hsu-web-dev.pdf',
}