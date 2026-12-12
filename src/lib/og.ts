import type { ImageMetadata } from 'astro';
import type { Track } from './tracks';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/og/*.png', {
    eager: true,
});

function find(name: string): ImageMetadata | undefined {
    const key = Object.keys(files).find((k) => k.endsWith(`/${name}.png`));
    return key ? files[key].default : undefined;
}

export function ogImageFor(track: Track): ImageMetadata | undefined {
    return find(track) ?? find('default');
}