import { Helmet } from 'react-helmet-async'
import { useSitePreferences, type TranslationKey } from '../context/SitePreferences'

type PageHeadProps = {
  title: string
  description: string
  keywords: string[]
  canonicalPath?: string
  noindex?: boolean
  extraSchema?: Record<string, unknown>
}

function PageHead({
  title,
  description,
  keywords,
  canonicalPath = '/',
  noindex = false,
  extraSchema,
}: PageHeadProps) {
  const { language, t } = useSitePreferences()
  const rawSiteUrl = (import.meta.env.VITE_RESOLVED_SITE_URL || import.meta.env.VITE_SITE_URL || 'https://stromas.pages.dev').replace(/\/+$/, '')
  const siteUrl = rawSiteUrl && !rawSiteUrl.includes('your-domain.example') ? rawSiteUrl : ''
  const siteBaseUrl = siteUrl ? `${siteUrl}${import.meta.env.BASE_URL}` : undefined
  const canonicalUrl = !noindex && siteBaseUrl
    ? `${siteBaseUrl}${canonicalPath.replace(/^\/+/, '')}`
    : undefined

  const translatedMetadata: Record<string, [TranslationKey, TranslationKey]> = {
    Home: ['meta.homeTitle', 'meta.homeDescription'],
    'About Us': ['meta.aboutTitle', 'meta.aboutDescription'],
    'Our Services': ['meta.servicesTitle', 'meta.servicesDescription'],
    'Contact Us': ['meta.contactTitle', 'meta.contactDescription'],
    'Privacy Policy': ['meta.privacyTitle', 'meta.privacyDescription'],
    'Page Not Found': ['meta.notFoundTitle', 'meta.notFoundDescription'],
  }

  const translationKeys = translatedMetadata[title]
  const pageTitle = language === 'ar' && translationKeys
    ? t(translationKeys[0])
    : title === 'Home' ? 'STROMAS | Integrated Services & Solutions' : `${title} | STROMAS`
  const pageDescription = language === 'ar' && translationKeys ? t(translationKeys[1]) : description

  const graph: Record<string, unknown>[] = [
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
    {
      '@type': 'WebSite',
      '@id': siteBaseUrl ? `${siteBaseUrl}#website` : '#website',
      name: 'STROMAS',
      alternateName: ['STROMAS Integrated Services & Solutions', 'ستروماس'],
      url: siteBaseUrl,
      inLanguage: ['en', 'ar'],
      publisher: { '@id': siteBaseUrl ? `${siteBaseUrl}#organization` : '#organization' },
    },
    {
      '@type': 'WebPage',
      name: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      inLanguage: language,
      isPartOf: { '@id': siteBaseUrl ? `${siteBaseUrl}#website` : '#website' },
    },
  ]

  if (canonicalPath !== '/' && !noindex && siteBaseUrl && canonicalUrl) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: language === 'ar' ? t('nav.home') : 'Home',
          item: siteBaseUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: title,
          item: canonicalUrl,
        },
      ],
    })
  }

  if (extraSchema) {
    graph.push(extraSchema)
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': graph,
  }

  const robotsContent = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="application-name" content="STROMAS" />
      <meta name="author" content="STROMAS" />
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="robots" content={robotsContent} />
      <meta name="theme-color" content="#0b1f3a" />
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}
      {canonicalUrl ? <link rel="alternate" hrefLang="en" href={canonicalUrl} /> : null}
      {canonicalUrl ? <link rel="alternate" hrefLang="ar" href={canonicalUrl} /> : null}
      {canonicalUrl ? <link rel="alternate" hrefLang="x-default" href={canonicalUrl} /> : null}
      <meta property="og:site_name" content="STROMAS" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={language === 'ar' ? 'ar_EG' : 'en_US'} />
      {canonicalUrl ? <meta property="og:url" content={canonicalUrl} /> : null}
      {siteBaseUrl ? <meta property="og:image" content={`${siteBaseUrl}stromas-mark.svg`} /> : null}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      {siteBaseUrl ? <meta name="twitter:image" content={`${siteBaseUrl}stromas-mark.svg`} /> : null}
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  )
}

export default PageHead
