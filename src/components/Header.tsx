import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useSitePreferences } from '../context/SitePreferences'

const desktopLinkClass =
  'relative rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 outline-none transition-colors hover:bg-slate-100/80 hover:text-[#0b1f3a] focus-visible:ring-2 focus-visible:ring-orange-500 aria-[current=page]:bg-[#0b1f3a]/8 aria-[current=page]:font-bold aria-[current=page]:text-[#0b1f3a] dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white dark:aria-[current=page]:bg-white/10 dark:aria-[current=page]:text-white'

const mobileLinkClass =
  'rounded-xl px-4 py-3 text-base font-semibold text-slate-700 outline-none transition-colors hover:bg-slate-100 hover:text-[#0b1f3a] focus-visible:ring-2 focus-visible:ring-orange-500 aria-[current=page]:bg-[#0b1f3a]/8 aria-[current=page]:font-bold aria-[current=page]:text-[#0b1f3a] dark:text-slate-200 dark:hover:bg-slate-800 dark:aria-[current=page]:bg-white/10 dark:aria-[current=page]:text-white'

function Header() {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const { language, theme, toggleLanguage, toggleTheme, t } = useSitePreferences()
  const closeMenu = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-[#07111f]/85">
      <div className="mx-auto flex h-[74px] w-[calc(100%-32px)] max-w-[1200px] items-center justify-between gap-4 md:h-[82px]">
        <Link
          className="group flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#07111f]"
          to="/"
          aria-label={t('brand.homeLabel')}
          onClick={closeMenu}
        >
          <div className="grid size-10 place-items-center rounded-xl bg-[#0b1f3a]/5 p-1.5 transition group-hover:bg-orange-500/10 dark:bg-white/5 md:size-11">
            <img className="size-full" src={`${import.meta.env.BASE_URL}stromas-mark.svg`} width="40" height="40" alt="" />
          </div>
          <span className="flex flex-col">
            <span className="font-display text-xl font-extrabold tracking-[0.14em] text-[#0b1f3a] dark:text-white md:text-[22px]">
              STROMAS
            </span>
            <span className="text-[10px] font-bold tracking-[0.12em] text-orange-600 dark:text-orange-400">
              {t('brand.descriptor')}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1.5 md:flex" aria-label={t('nav.label')}>
          <NavLink className={desktopLinkClass} to="/" end>{t('nav.home')}</NavLink>
          <NavLink className={desktopLinkClass} to="/about">{t('nav.about')}</NavLink>
          <NavLink className={desktopLinkClass} to="/services">{t('nav.services')}</NavLink>
          <NavLink
            className="ms-2 rounded-lg bg-[#0b1f3a] px-4 py-2.5 text-sm font-bold text-white shadow-sm outline-none transition hover:bg-[#16365e] focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:bg-orange-500 dark:text-slate-950 dark:hover:bg-orange-400"
            to="/contact"
          >
            {t('nav.contact')}
          </NavLink>

          <div className="ms-3 flex items-center gap-1.5 border-s border-slate-200 ps-3 dark:border-slate-800">
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs font-bold text-[#0b1f3a] outline-none transition hover:border-slate-300 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800"
              type="button"
              aria-label={t('language.label')}
              aria-pressed={language === 'ar'}
              onClick={toggleLanguage}
            >
              <Globe aria-hidden="true" size={14} className="text-orange-500" />
              <span>{language === 'en' ? t('language.switch') : 'EN'}</span>
            </button>
            <button
              className="grid size-9 place-items-center rounded-lg border border-slate-200/80 bg-slate-50/80 text-[#0b1f3a] outline-none transition hover:border-slate-300 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800"
              type="button"
              aria-label={theme === 'light' ? t('theme.switchToDark') : t('theme.switchToLight')}
              aria-pressed={theme === 'dark'}
              title={theme === 'light' ? t('theme.dark') : t('theme.light')}
              onClick={toggleTheme}
            >
              {theme === 'light' ? <Moon aria-hidden="true" size={16} /> : <Sun aria-hidden="true" size={16} />}
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            className="grid size-10 place-items-center rounded-lg border border-slate-200 text-[#0b1f3a] outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-slate-700 dark:text-slate-100"
            type="button"
            aria-label={theme === 'light' ? t('theme.switchToDark') : t('theme.switchToLight')}
            onClick={toggleTheme}
          >
            {theme === 'light' ? <Moon aria-hidden="true" size={18} /> : <Sun aria-hidden="true" size={18} />}
          </button>
          <button
            className="grid size-10 place-items-center rounded-lg border border-slate-200 text-[#0b1f3a] outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-slate-700 dark:text-white"
            type="button"
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? t('nav.close') : t('nav.open')}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="primary-navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#07111f] md:hidden"
            aria-label={t('nav.label')}
          >
            <div className="mx-auto flex w-[calc(100%-32px)] flex-col gap-1.5 py-4">
              <NavLink className={mobileLinkClass} to="/" end onClick={closeMenu}>{t('nav.home')}</NavLink>
              <NavLink className={mobileLinkClass} to="/about" onClick={closeMenu}>{t('nav.about')}</NavLink>
              <NavLink className={mobileLinkClass} to="/services" onClick={closeMenu}>{t('nav.services')}</NavLink>
              <NavLink
                className="mt-2 rounded-xl bg-[#0b1f3a] px-4 py-3 text-center text-base font-bold text-white outline-none transition hover:bg-[#16365e] dark:bg-orange-500 dark:text-slate-950"
                to="/contact"
                onClick={closeMenu}
              >
                {t('nav.contact')}
              </NavLink>
              <button
                className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#0b1f3a] dark:border-slate-700 dark:text-slate-100"
                type="button"
                aria-label={t('language.label')}
                aria-pressed={language === 'ar'}
                onClick={() => { toggleLanguage(); closeMenu() }}
              >
                <Globe aria-hidden="true" size={16} className="text-orange-500" />
                <span>{language === 'en' ? t('language.switch') : 'English'}</span>
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Header
