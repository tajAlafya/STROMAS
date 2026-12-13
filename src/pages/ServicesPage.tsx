import { useState } from 'react'
import { ArrowUpRight, HeartPulse } from 'lucide-react'
import PageHead from '../components/PageHead'
import PageShell from '../components/PageShell'
import ServiceGrid from '../components/ServiceGrid'
import { services, type ServiceCategoryKey } from '../data/services'
import { useSitePreferences } from '../context/SitePreferences'

type FilterOption = 'all' | ServiceCategoryKey

function ServicesPage() {
  const [filter, setFilter] = useState<FilterOption>('all')
  const { language, t } = useSitePreferences()

  const servicesSchema = {
    '@type': 'ItemList',
    name: language === 'ar' ? 'خدمات STROMAS' : 'STROMAS Services',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: language === 'ar' ? service.nameAr : service.name,
        serviceType: language === 'ar' ? service.categoryAr : service.category,
        description: language === 'ar' ? service.descriptionAr : service.description,
        provider: {
          '@type': 'Organization',
          name: 'STROMAS',
        },
        ...(service.link !== '#' ? { url: service.link } : {}),
      },
    })),
  }

  const filterOptions: { key: FilterOption; label: string }[] = [
    { key: 'all', label: t('services.filterAll') },
    { key: 'healthcare', label: t('services.filterHealthcare') },
    { key: 'consulting', label: t('services.filterConsulting') },
    { key: 'supplies', label: t('services.filterSupplies') },
    { key: 'marketing', label: t('services.filterMarketing') },
  ]

  return (
    <>
      <PageHead
        title="Our Services"
        canonicalPath="/services"
        description="Explore STROMAS services: Al Afia healthcare discount card, agricultural and educational consulting, general supplies, direct advertising and digital marketing."
        keywords={['STROMAS services', 'Al Afia Card', 'healthcare discount card', 'agricultural consulting', 'educational consulting', 'general supplies', 'procurement services', 'direct advertising', 'digital marketing']}
        extraSchema={servicesSchema}
      />
      <PageShell>
        <section className="bg-architectural-grid border-b border-slate-200/80 bg-[#f8f5ef] py-16 dark:border-slate-800 dark:bg-[#091526] md:py-24" aria-labelledby="services-title">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <div className="max-w-[820px]">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-1.5 w-6 rounded-full bg-orange-500" aria-hidden="true" />
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">{t('services.kicker')}</p>
              </div>
              <h1 id="services-title" className="font-display text-4xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-6xl">
                {t('services.title')}
              </h1>
              <p className="mt-5 max-w-[640px] text-lg leading-8 text-slate-600 dark:text-slate-300">
                {t('services.intro')}
              </p>
            </div>

            {/* Category Filters */}
            <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label={t('services.listLabel')}>
              {filterOptions.map((option) => {
                const active = filter === option.key
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(option.key)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                      active
                        ? 'bg-[#0b1f3a] text-white shadow-sm dark:bg-orange-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-[#0b1f3a] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20" aria-label={t('services.listLabel')}>
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <ServiceGrid filterKey={filter} />
          </div>
        </section>

        {/* Featured Al Afia Spotlight */}
        <section className="pb-16 md:pb-24" aria-labelledby="afia-card">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <div className="relative overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-[#fdfcf9] to-orange-50/50 p-8 shadow-sm dark:border-orange-500/20 dark:from-slate-900 dark:to-slate-900/60 md:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-[780px]">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                    <HeartPulse aria-hidden="true" size={14} />
                    <span>{t('services.afiaKicker')}</span>
                  </div>
                  <h2 id="afia-card" className="font-display text-3xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-4xl">
                    {t('services.afiaTitle')}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                    {t('services.afiaDescription')}
                  </p>
                </div>

                <a
                  href="https://tajalafya.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0b1f3a] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#16365e] focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-orange-500 dark:text-slate-950 dark:hover:bg-orange-400"
                >
                  <span>{t('services.visitLink')}</span>
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  )
}

export default ServicesPage
