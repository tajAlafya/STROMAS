import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const SITE_BASE_URL = 'https://stromas.pages.dev/'
const GOOGLE_SITE_VERIFICATION = 'CymYPuhotPTCxpUXN-sQXcXKeWCVWKbc-fTucjkJElI'

const canonicalTags = [
  `<link rel="canonical" href="${SITE_BASE_URL}" data-rh="true" />`,
  `<meta property="og:url" content="${SITE_BASE_URL}" data-rh="true" />`,
  `<meta property="og:image" content="${SITE_BASE_URL}stromas-mark.svg" data-rh="true" />`,
  `<meta name="twitter:image" content="${SITE_BASE_URL}stromas-mark.svg" data-rh="true" />`,
].join('\n    ')

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_BASE_URL}#website`,
      name: 'STROMAS',
      alternateName: ['STROMAS Integrated Services & Solutions', 'ستروماس'],
      url: SITE_BASE_URL,
      inLanguage: ['en', 'ar'],
      publisher: {
        '@id': `${SITE_BASE_URL}#organization`,
      },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_BASE_URL}#organization`,
      name: 'STROMAS',
      alternateName: 'STROMAS Integrated Services & Solutions',
      url: SITE_BASE_URL,
      logo: `${SITE_BASE_URL}stromas-mark.svg`,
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

const verificationTag = `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />`
const structuredDataTag = `<script type="application/ld+json" data-rh="true">${JSON.stringify(structuredData)}</script>`

export default defineConfig({
  base: '/',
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
})
