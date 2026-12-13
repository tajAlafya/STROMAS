import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import PageShell from '../components/PageShell'
import { useSitePreferences } from '../context/SitePreferences'

function NotFoundPage() {
  const { t } = useSitePreferences()

  return (
    <PageShell>
      <PageHead
        title="Page Not Found"
        canonicalPath="/404"
        noindex
        description="The requested STROMAS page could not be found."
        keywords={['STROMAS page not found']}
      />
      <section className="bg-architectural-grid py-24 dark:bg-[#07111f] md:py-32" aria-labelledby="not-found-title">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[720px] text-center">
          <span className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:border-orange-500/30 dark:bg-orange-950/50 dark:text-orange-400">
            {t('notFound.kicker')}
          </span>
          <h1 id="not-found-title" className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-6xl">
            {t('notFound.title')}
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm outline-none transition hover:bg-[#16365e] focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-orange-500 dark:text-slate-950 dark:hover:bg-orange-400"
              to="/"
            >
              <span>{t('notFound.home')}</span>
              <ArrowRight aria-hidden="true" size={18} className="rtl:rotate-180" />
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-[#0b1f3a] outline-none transition hover:border-[#0b1f3a] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              to="/services"
            >
              <span>{t('nav.services')}</span>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default NotFoundPage
