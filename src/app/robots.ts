import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admins', '/invite', '/stripe', '/pin'] }],
    sitemap: new URL('/sitemap.xml', process.env.NEXT_PUBLIC_SITE_URL ?? 'https://world.alariawiki.online').toString(),
  };
}
