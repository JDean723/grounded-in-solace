import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.groundedinsolace.com';
  const now = new Date();
  return [
    { url: base, lastModified: now, priority: 1 },
    { url: `${base}/care-team/jenique`, lastModified: now, priority: 0.8 },
    { url: `${base}/care-team/antanet`, lastModified: now, priority: 0.8 },
  ];
}
