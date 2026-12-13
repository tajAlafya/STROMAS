import { mkdir, writeFile } from 'node:fs/promises'

const SITE_BASE_URL = 'https://stromas.pages.dev/'

const routes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/services', changefreq: 'weekly', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
]

await mkdir('public', { recursive: true })

const lastmod = new Date().toISOString().split('T')[0]
const urls = routes
  .map((route) => {
    const loc = `${SITE_BASE_URL}${route.path.replace(/^\/+/, '')}`
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      '  </url>',
    ].join('\n')
  })
  .join('\n')

await writeFile(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

await writeFile(
  'public/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_BASE_URL}sitemap.xml\n`,
)

console.log(`Generated static sitemap and robots.txt for ${SITE_BASE_URL}`)
