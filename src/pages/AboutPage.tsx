import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'
import { useSitePreferences } from '../context/SitePreferences'

function AboutPage() {
  const { t } = useSitePreferences()

  const steps = [
    { num: '01', title: t('about.understand'), text: t('about.understandText') },
    { num: '02', title: t('about.coordinate'), text: t('about.coordinateText') },
    { num: '03', title: t('about.deliver'), text: t('about.deliverText') },
  ]

  return (
    <>
      <PageHead
        title="About Us"
        canonicalPath="/about"
        description="Learn about STROMAS, a multi-service business bringing healthcare benefits, consulting, supply, advertising and marketing solutions together."
        keywords={['about STROMAS', 'STROMAS company', 'integrated services', 'multi-service business', 'healthcare benefits', 'consulting', 'supply services', 'advertising solutions']}
      />
      <PageShell>
        <section className="bg-architectural-grid border-b border-slate-200/80 bg-[#f8f5ef] py-16 dark:border-slate-800 dark:bg-[#091526] md:py-24" aria-labelledby="about-title">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <div className="max-w-[820px]">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-1.5 w-6 rounded-full bg-orange-500" aria-hidden="true" />
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">{t('about.kicker')}</p>
              </div>
              <h1 id="about-title" className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-6xl lg:text-7xl">
                {t('about.headlineFirst')}
                <br />
                <span className="text-orange-500">{t('about.headlineSecond')}</span>
              </h1>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="who-we-are">
          <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1200px] items-start gap-10 md:grid-cols-[.85fr_1.15fr] md:gap-16">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">{t('about.who')}</p>
              <h2 id="who-we-are" className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-4xl">
                {t('about.title')}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 md:p-9">
              <div className="space-y-5 text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
                <p>{t('about.paragraphOne')}</p>
                <p>{t('about.paragraphTwo')}</p>
              </div>
              <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1f3a] transition hover:text-orange-600 dark:text-white dark:hover:text-orange-400"
                >
                  <span>{t('home.explore')}</span>
                  <ArrowRight aria-hidden="true" size={16} className="rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200/80 bg-slate-50/80 py-16 dark:border-slate-800 dark:bg-[#091526] md:py-24" aria-labelledby="approach">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">{t('about.ourApproach')}</p>
            <h2 id="approach" className="font-display text-3xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-5xl">
              {t('about.clear')}
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => (
                <Reveal key={step.num} delay={index * 0.08}>
                  <article className="h-full rounded-2xl border border-slate-200/90 border-t-4 border-t-orange-500 bg-white p-8 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:border-t-orange-500 dark:bg-slate-900">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-orange-50 font-display text-xs font-extrabold text-orange-600 dark:bg-orange-950/60 dark:text-orange-400">
                      {step.num}
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold text-[#0b1f3a] dark:text-slate-100">{step.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{step.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </PageShell>
    </>
  )
}

export default AboutPage
