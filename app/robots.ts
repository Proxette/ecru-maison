import type { MetadataRoute } from 'next';

const SITE = 'https://ecru-maison.example';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/cart', '/checkout'],
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
