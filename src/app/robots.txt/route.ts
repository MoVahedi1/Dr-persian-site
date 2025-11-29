import { NextResponse } from 'next/server';

export function GET() {
  const robots = `User-agent: *
Allow: /

Sitemap: https://your-clinic.com/sitemap.xml

# Disallow specific paths if needed
# Disallow: /api/
# Disallow: /admin/
# Disallow: /_next/
# Disallow: /static/

# Crawl delay (optional)
# Crawl-delay: 1`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}