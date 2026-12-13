import { ArrowUpRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSitePreferences } from '../context/SitePreferences'

function Footer() {
  const { t } = useSitePreferences()
  const linkClass =
    'inline-flex items-center gap-1 rounded-sm text-sm text-slate-300 outline-none transition hover:text-orange-400 focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061324]'

  return (
    <footer className="border-t border-white/10 bg-[#061324] text-slate-300">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1200px] gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Link
            className="inline-flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            to="/"
          >
            <img className="size-9" src={`${import.meta.env.BASE_URL}stromas-mark.svg`} width="36" height="36" alt="" />
            <span className="font-display text-xl font-black tracking-[0.14em] text-white">STROMAS</span>
          </Link>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-orange-400">{t('brand.descriptor')}</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            {t('about.paragraphOne')}
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{t('nav.label')}</h3>
          <nav className="flex flex-col gap-3" aria-label="Footer navigation">
            <Link className={linkClass} to="/">{t('nav.home')}</Link>
            <Link className={linkClass} to="/about">{t('nav.about')}</Link>
            <Link className={linkClass} to="/services">{t('nav.services')}</Link>
            <Link className={linkClass} to="/contact">{t('footer.contact')}</Link>
          </nav>
        </div>

        <div className="md:col-span-4">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{t('contact.emailTitle')}</h3>
          <a
            className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white outline-none transition hover:border-orange-400/50 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-orange-400"
            dir="ltr"
            href={`mailto:stromas.official@gmail.com?subject=${encodeURIComponent(t('contact.subjectDefault'))}`}
          >
            <Mail aria-hidden="true" size={16} className="text-orange-400" />
            <span>stromas.official@gmail.com</span>
          </a>
          <div className="mt-6 flex flex-wrap gap-5">
            <Link className={linkClass} to="/privacy-policy">{t('footer.privacy')}</Link>
            <a
              className={linkClass}
              href="https://tajalafya.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t('services.afiaKicker')}</span>
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-[calc(100%-32px)] max-w-[1200px] flex-col items-start justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} STROMAS. {t('footer.rights')}</p>
          <p className="text-slate-400">
            build by{' '}
            <a
              href="https://linktr.ee/abdallaOmran"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition hover:text-orange-300 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              AkiraOmran
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
