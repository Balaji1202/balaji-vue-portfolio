import rawConfig from '@site/config';
import type { SiteConfig } from '../sites/schema';

/** The config of the site being built. Chosen at build time through the `@site` alias. */
export const site: SiteConfig = rawConfig;

// Photos are converted to WebP at build time; each import resolves to a hashed URL.
const photos = import.meta.glob<string>('@site/assets/*.{jpg,png}', {
  eager: true,
  import: 'default',
  query: { format: 'webp', quality: '80', w: '1200', withoutEnlargement: 'true' },
});

const photoUrls = new Map(
  Object.entries(photos).map(([path, url]) => [path.replace(/^.*\/|\.\w+$/g, ''), url]),
);

/** URL of a site image by the name used in the config. The build guarantees the file exists. */
export function imageUrl(name: string): string {
  const url = photoUrls.get(name);
  if (url === undefined) throw new Error(`No image named "${name}" in this site's assets`);
  return url;
}
