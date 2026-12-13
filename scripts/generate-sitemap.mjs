import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const routes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/services', changefreq: 'weekly', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
]

const envFiles = ['.env', '.env.local', '.env.production', '.env.production.local']
const shellEnvironmentKeys = new Set(Object.keys(process.env))

for (const file of envFiles) {
  try {
    const contents = await readFile(file, 'utf8')
    for (const line of contents.split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (!match || shellEnvironmentKeys.has(match[1])) continue
      const value = match[2].replace(/^(['"])(.*)\1$/, '$2').replace(/\s+#.*$/, '')
      process.env[match[1]] = value
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

const configuredUrl = (process.env.VITE_SITE_URL || process.env.CF_PAGES_URL || 'https://stromas.pages.dev').trim().replace(/\/+$/, '')
const basePath = process.env.VITE_BASE_PATH || '/'
let siteUrl

if (!basePath.startsWith('/') || !basePath.endsWith('/') || basePath.includes('..') || /[?#]/.test(basePath)) {
  throw new Error('VITE_BASE_PATH must be an absolute path ending with a slash, for example /')
}

if (configuredUrl && !configuredUrl.includes('your-domain.example')) {
  const parsedUrl = new URL(configuredUrl)
  if (
    parsedUrl.protocol !== 'https:'
    || parsedUrl.pathname !== '/'
    || parsedUrl.search
    || parsedUrl.hash
    || parsedUrl.username
    || parsedUrl.password
  ) {
    throw new Error('VITE_SITE_URL must be an HTTPS origin, for example https://example.com')
  }
  siteUrl = parsedUrl.origin
}

await mkdir('public', { recursive: true })

if (!siteUrl) {
  await rm('public/sitemap.xml', { force: true })
  await writeFile(
    'public/robots.txt',
    'User-agent: *\nAllow: /\n',
  )
  console.log('Skipped sitemap generation: set VITE_SITE_URL (or deploy on Cloudflare Pages) before publishing.')
} else {
  const siteBaseUrl = `${siteUrl}${basePath}`
  const lastmod = new Date().toISOString().split('T')[0]
  const urls = routes
    .map((route) => {
      const loc = `${siteBaseUrl}${route.path.replace(/^\/+/, '')}`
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
    `User-agent: *\nAllow: /\n\nSitemap: ${siteBaseUrl}sitemap.xml\n`,
  )
  console.log(`Generated sitemap for ${siteBaseUrl}`)
}
