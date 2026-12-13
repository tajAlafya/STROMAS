import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Clock, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services, type ServiceCategoryKey } from '../data/services'
import { useSitePreferences } from '../context/SitePreferences'

type ServiceGridProps = {
  compact?: boolean
  filterKey?: 'all' | ServiceCategoryKey
}

function ServiceGrid({ compact = false, filterKey = 'all' }: ServiceGridProps) {
  const filtered = filterKey === 'all'
    ? services
    : services.filter((service) => service.categoryKey === filterKey)
  const displayedServices = compact ? filtered.slice(0, 3) : filtered
  const reduceMotion = useReducedMotion()
  const { language, t } = useSitePreferences()

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {displayedServices.map((service, index) => {
        const Icon = service.icon
        const isLive = service.link !== '#'
        const indexLabel = String(index + 1).padStart(2, '0')

        return (
          <motion.article
            layout
            key={service.id}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.38, delay: index * 0.05, ease: 'easeOut' }}
            className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange-300/80 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-orange-500/40"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0b1f3a] via-orange-500 to-orange-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true" />

            <div className="mb-6 flex items-center justify-between">
              <div
                className="grid size-12 place-items-center rounded-xl bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white dark:bg-orange-950/60 dark:text-orange-400 dark:group-hover:bg-orange-500 dark:group-hover:text-slate-950"
                aria-hidden="true"
              >
                <Icon size={24} strokeWidth={1.9} />
              </div>
              <span className="font-display text-xs font-extrabold tracking-widest text-slate-300 dark:text-slate-700">
                {indexLabel}
              </span>
            </div>

            <span className="mb-2.5 inline-flex w-fit rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {language === 'ar' ? service.categoryAr : service.category}
            </span>

            <h3 className="mb-2.5 font-display text-xl font-bold tracking-tight text-[#0b1f3a] dark:text-slate-100">
              {language === 'ar' ? service.nameAr : service.name}
            </h3>

            <p className="mb-6 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {language === 'ar' ? service.descriptionAr : service.description}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              {isLive ? (
                <a
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0b1f3a] px-3.5 py-2 text-xs font-bold text-white outline-none transition hover:bg-[#16365e] focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-orange-500 dark:text-slate-950 dark:hover:bg-orange-400"
                  href={service.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{t('services.visitLink')}</span>
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                    <Clock aria-hidden="true" size={14} />
                    <span>{t('services.pending')}</span>
                  </span>
                  <Link
                    to={`/contact?topic=${encodeURIComponent(language === 'ar' ? service.nameAr : service.name)}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 outline-none transition hover:text-orange-700 focus-visible:ring-2 focus-visible:ring-orange-500 dark:text-orange-400 dark:hover:text-orange-300"
                  >
                    <span>{t('services.enquire')}</span>
                    <ArrowRight aria-hidden="true" size={13} className="rtl:rotate-180" />
                  </Link>
                </>
              )}
            </div>
          </motion.article>
        )
      })}
    </div>
  )
}

export default ServiceGrid
