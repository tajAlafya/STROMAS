import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceGrid from '../components/ServiceGrid'
import { services } from '../data/services'
import { useSitePreferences } from '../context/SitePreferences'

function HomePage() {
  const focusClass =
    'rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2'
  const reduceMotion = useReducedMotion()
  const { language, t } = useSitePreferences()

  const pillars = [
    { icon: Compass, title: t('home.pillarOneTitle'), text: t('home.pillarOneText') },
    { icon: Layers, title: t('home.pillarTwoTitle'), text: t('home.pillarTwoText') },
    { icon: ShieldCheck, title: t('home.pillarThreeTitle'), text: t('home.pillarThreeText') },
  ]

  const faqs = [
    { q: t('home.faq1Q'), a: t('home.faq1A') },
    { q: t('home.faq2Q'), a: t('home.faq2A') },
    { q: t('home.faq3Q'), a: t('home.faq3A') },
  ]

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <>
      <PageHead
        title="Home"
        canonicalPath="/"
        description="Explore STROMAS: Al Afia healthcare discount benefits, agricultural and educational consulting, general supplies, direct advertising and digital marketing."
        keywords={['STROMAS', 'integrated services', 'Al Afia Card', 'healthcare discount card', 'agricultural consulting', 'educational consulting', 'general supplies', 'direct advertising', 'digital marketing']}
        extraSchema={faqSchema}
      />
      <PageShell>
        {/* Hero Section */}
        <section
          className="bg-architectural-grid relative overflow-hidden border-b border-slate-200/80 bg-[#fdfcf9] dark:border-slate-800/80 dark:bg-[#07111f]"
          aria-labelledby="home-title"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-[480px] rounded-full bg-orange-500/10 blur-3xl dark:bg-orange-500/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 left-1/4 size-[360px] rounded-full bg-[#0b1f3a]/5 blur-3xl dark:bg-sky-500/10"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid w-[calc(100%-32px)] max-w-[1200px] items-center gap-12 py-16 lg:grid-cols-[1.08fr_.92fr] lg:gap-14 lg:py-24">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/90 px-3.5 py-1.5 dark:border-orange-500/30 dark:bg-orange-950/50">
                <span className="size-2 rounded-full bg-orange-500" aria-hidden="true" />
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-orange-700 dark:text-orange-300">
                  {t('home.kicker')}
                </span>
              </div>

              <h1
                id="home-title"
                className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-[#0b1f3a] dark:text-slate-50 sm:text-6xl lg:text-[72px]"
              >
                {t('home.headline.first')}
                <br />
                <span className="text-orange-500">{t('home.headline.second')}</span>
              </h1>

              <p className="mt-6 max-w-[600px] text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
                {t('home.description')}
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
                <Link
                  className={`${focusClass} inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#0b1f3a] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0b1f3a]/15 transition hover:-translate-y-0.5 hover:bg-[#16365e] dark:bg-orange-500 dark:text-slate-950 dark:shadow-orange-500/15 dark:hover:bg-orange-400`}
                  to="/services"
                >
                  <span>{t('home.explore')}</span>
                  <ArrowRight aria-hidden="true" size={18} className="rtl:rotate-180" />
                </Link>
                <a
                  className={`${focusClass} inline-flex min-h-[52px] items-center justify-center border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-[#0b1f3a] transition hover:border-[#0b1f3a] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500`}
                  href={`mailto:stromas.official@gmail.com?subject=${encodeURIComponent(t('contact.subjectDefault'))}`}
                >
                  {t('home.email')}
                </a>
              </div>
            </Reveal>

            {/* Architectural 6-Service Hub */}
            <Reveal delay={0.12}>
              <div
                className="relative rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-2xl shadow-[#0b1f3a]/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 md:p-7"
                role="region"
                aria-label={t('home.imageAlt')}
              >
                <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="grid size-8 place-items-center rounded-lg bg-[#0b1f3a] text-xs font-black text-white dark:bg-orange-500 dark:text-slate-950">
                      S
                    </div>
                    <div>
                      <p className="font-display text-sm font-extrabold tracking-wider text-[#0b1f3a] dark:text-white">STROMAS</p>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{t('home.hubLabel')}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 aria-hidden="true" size={12} />
                    <span>{t('home.hubActive')}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {services.map((service, idx) => {
                    const Icon = service.icon
                    const isLive = service.link !== '#'
                    return (
                      <motion.div
                        key={service.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.15 + idx * 0.04 }}
                        className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition hover:border-orange-200 hover:bg-orange-50/40 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-orange-500/30"
                      >
                        <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-orange-600 shadow-xs dark:bg-slate-900 dark:text-orange-400">
                          <Icon aria-hidden="true" size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-display text-xs font-bold text-[#0b1f3a] dark:text-slate-100">
                            {language === 'ar' ? service.nameAr : service.name}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {language === 'ar' ? service.categoryAr : service.category}
                            {isLive ? ' • ●' : ''}
                          </p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Value Pillars Strip */}
        <section className="border-b border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-[#091526]">
          <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1200px] gap-6 md:grid-cols-3 md:gap-8">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="flex items-start gap-4">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#0b1f3a]/5 text-orange-600 dark:bg-white/5 dark:text-orange-400">
                    <Icon aria-hidden="true" size={20} />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-[#0b1f3a] dark:text-slate-100">{pillar.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{pillar.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Services Overview */}
        <section className="bg-slate-50/70 py-16 dark:bg-[#07111f] md:py-24" aria-labelledby="services-overview">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div id="services-overview">
                <SectionHeading eyebrow={t('home.whatWeDo')} title={t('home.practical')} />
              </div>
              <Link
                className={`${focusClass} inline-flex items-center gap-2 border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0b1f3a] shadow-xs transition hover:border-orange-300 hover:text-orange-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-orange-500/40`}
                to="/services"
              >
                <span>{t('home.viewAll')}</span>
                <ArrowRight aria-hidden="true" size={16} className="rtl:rotate-180" />
              </Link>
            </div>
            <ServiceGrid compact />
          </div>
        </section>

        {/* Approach Banner */}
        <section className="relative overflow-hidden bg-[#0b1f3a] py-16 md:py-22" aria-labelledby="approach-title">
          <div
            className="pointer-events-none absolute right-0 top-0 size-80 rounded-full bg-orange-500/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex w-[calc(100%-32px)] max-w-[1200px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-1.5 w-6 rounded-full bg-orange-400" aria-hidden="true" />
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-300">{t('home.aboutKicker')}</p>
              </div>
              <h2 id="approach-title" className="font-display max-w-[720px] text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
                {t('home.approach')}
              </h2>
            </div>
            <Link
              className={`${focusClass} inline-flex shrink-0 items-center gap-2.5 bg-white px-6 py-4 text-sm font-extrabold text-[#0b1f3a] shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-50`}
              to="/about"
            >
              <span>{t('home.discover')}</span>
              <ArrowRight aria-hidden="true" size={18} className="rtl:rotate-180" />
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-16 dark:bg-[#07111f] md:py-24" aria-labelledby="faq-title">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <div id="faq-title" className="mb-10">
              <SectionHeading eyebrow={t('home.faqKicker')} title={t('home.faqTitle')} />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {faqs.map((faq) => (
                <article
                  key={faq.q}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <h3 className="font-display text-lg font-bold text-[#0b1f3a] dark:text-slate-100">{faq.q}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{faq.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </PageShell>
    </>
  )
}

export default HomePage
