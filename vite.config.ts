import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const verificationToken = env.VITE_GOOGLE_SITE_VERIFICATION?.trim() || 'CymYPuhotPTCxpUXN-sQXcXKeWCVWKbc-fTucjkJElI'
  const rawSiteUrl = (env.VITE_SITE_URL || env.CF_PAGES_URL || 'https://stromas.pages.dev').trim().replace(/\/+$/, '')
  const basePath = env.VITE_BASE_PATH || '/'
  let siteOrigin: string | undefined

  if (!basePath.startsWith('/') || !basePath.endsWith('/') || basePath.includes('..') || /[?#]/.test(basePath)) {
    throw new Error('VITE_BASE_PATH must be an absolute path ending with a slash, for example /')
  }

  if (rawSiteUrl && !rawSiteUrl.includes('your-domain.example')) {
    const parsedUrl = new URL(rawSiteUrl)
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
    siteOrigin = parsedUrl.origin
  }

  const siteBaseUrl = siteOrigin ? `${siteOrigin}${basePath}` : undefined
  const verificationTag = verificationToken
    ? `<meta name="google-site-verification" content="${verificationToken
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')}" />`
    : ''

  const canonicalTags = siteBaseUrl
    ? [
        `<link rel="canonical" href="${siteBaseUrl}" data-rh="true" />`,
        `<meta property="og:url" content="${siteBaseUrl}" data-rh="true" />`,
        `<meta property="og:image" content="${siteBaseUrl}stromas-mark.svg" data-rh="true" />`,
        `<meta name="twitter:image" content="${siteBaseUrl}stromas-mark.svg" data-rh="true" />`,
      ].join('\n    ')
    : ''

  // Static JSON-LD in initial HTML so Googlebot reads the WebSite name ("STROMAS") immediately
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': siteBaseUrl ? `${siteBaseUrl}#website` : '#website',
        name: 'STROMAS',
        alternateName: ['STROMAS Integrated Services & Solutions', 'ستروماس'],
        url: siteBaseUrl,
        inLanguage: ['en', 'ar'],
        publisher: {
          '@id': siteBaseUrl ? `${siteBaseUrl}#organization` : '#organization',
        },
      },
      {
        '@type': 'Organization',
        '@id': siteBaseUrl ? `${siteBaseUrl}#organization` : '#organization',
        name: 'STROMAS',
        alternateName: 'STROMAS Integrated Services & Solutions',
        url: siteBaseUrl,
        logo: siteBaseUrl ? `${siteBaseUrl}stromas-mark.svg` : undefined,
        description: 'STROMAS provides services across healthcare benefits, consulting, supplies, advertising and digital marketing.',
        email: 'stromas.official@gmail.com',
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'stromas.official@gmail.com',
          contactType: 'customer service',
          availableLanguage: ['English', 'Arabic'],
        },
      },
    ],
  }

  const structuredDataTag = `<script type="application/ld+json" data-rh="true">${JSON.stringify(structuredData)}</script>`

  return {
    base: basePath,
    define: {
      'import.meta.env.VITE_RESOLVED_SITE_URL': JSON.stringify(siteOrigin ?? ''),
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'stromas-seo-html-transform',
        transformIndexHtml(html) {
          return html
            .replace('<!-- GOOGLE_SITE_VERIFICATION -->', verificationTag)
            .replace('<!-- SITE_CANONICAL -->', canonicalTags)
            .replace('<!-- SITE_STRUCTURED_DATA -->', structuredDataTag)
        },
      },
    ],
  }
})
