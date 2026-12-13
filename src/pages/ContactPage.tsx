import { ArrowRight, Check, Copy, Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHead from '../components/PageHead'
import PageShell from '../components/PageShell'
import { services } from '../data/services'
import { useSitePreferences } from '../context/SitePreferences'

const OFFICIAL_EMAIL = 'stromas.official@gmail.com'

function ContactPage() {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topic') || ''
  const [topic, setTopic] = useState(initialTopic)
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const { language, t } = useSitePreferences()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored when clipboard API is unavailable
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const subject = String(form.get('subject') ?? '').trim()
    const selectedTopic = String(form.get('topic') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()

    const fullSubject = selectedTopic && subject
      ? `[${selectedTopic}] ${subject}`
      : subject || selectedTopic || t('contact.subjectDefault')

    const mailSubject = encodeURIComponent(fullSubject)
    const mailBody = encodeURIComponent(
      `${t('contact.bodyName')}: ${name}\n${t('contact.bodyEmail')}: ${email}${selectedTopic ? `\n${t('contact.topic')}: ${selectedTopic}` : ''}\n\n${message}`,
    )

    setStatus(t('contact.status'))
    window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${mailSubject}&body=${mailBody}`
  }

  const inputClass =
    'min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white'

  return (
    <>
      <PageHead
        title="Contact Us"
        canonicalPath="/contact"
        description="Contact STROMAS by email for enquiries about services or potential collaborations."
        keywords={['contact STROMAS', 'STROMAS email', 'STROMAS enquiries', 'STROMAS services']}
      />
      <PageShell>
        <section className="bg-architectural-grid border-b border-slate-200/80 bg-[#f8f5ef] py-16 dark:border-slate-800 dark:bg-[#091526] md:py-24" aria-labelledby="contact-title">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <div className="max-w-[820px]">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-1.5 w-6 rounded-full bg-orange-500" aria-hidden="true" />
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">{t('contact.kicker')}</p>
              </div>
              <h1 id="contact-title" className="font-display text-4xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-6xl">
                {t('contact.title')}
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{t('contact.intro')}</p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="email-title">
          <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1200px] items-start gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-8">
              <div className="mb-5 grid size-12 place-items-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-950/60 dark:text-orange-400">
                <Mail aria-hidden="true" size={22} />
              </div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
                {t('contact.emailKicker')}
              </p>
              <h2 id="email-title" className="font-display text-2xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-3xl">
                {t('contact.emailTitle')}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {t('contact.emailNote')}
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  className="inline-flex min-h-[48px] items-center justify-between gap-2 rounded-xl bg-[#0b1f3a] px-4 py-3 text-sm font-bold text-white outline-none transition hover:bg-[#16365e] focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-orange-500 dark:text-slate-950 dark:hover:bg-orange-400"
                  dir="ltr"
                  href={`mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(t('contact.subjectDefault'))}`}
                >
                  <span className="truncate">{OFFICIAL_EMAIL}</span>
                  <ArrowRight aria-hidden="true" size={16} className="shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-[#0b1f3a] outline-none transition hover:border-orange-300 hover:bg-orange-50/50 focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {copied ? <Check aria-hidden="true" size={15} className="text-emerald-600" /> : <Copy aria-hidden="true" size={15} />}
                  <span>{copied ? t('contact.copiedEmail') : t('contact.copyEmail')}</span>
                </button>
              </div>
            </div>

            <form
              className="grid gap-5 rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-9"
              onSubmit={handleSubmit}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#0b1f3a] dark:text-slate-100" htmlFor="name">
                    {t('contact.name')}
                  </label>
                  <input className={inputClass} id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#0b1f3a] dark:text-slate-100" htmlFor="email">
                    {t('contact.email')}
                  </label>
                  <input className={inputClass} id="email" name="email" type="email" autoComplete="email" dir="ltr" required />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#0b1f3a] dark:text-slate-100" htmlFor="topic">
                    {t('contact.topic')}
                  </label>
                  <select
                    className={inputClass}
                    id="topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="">{t('contact.topicGeneral')}</option>
                    {services.map((service) => {
                      const label = language === 'ar' ? service.nameAr : service.name
                      return (
                        <option key={service.id} value={label}>
                          {label}
                        </option>
                      )
                    })}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#0b1f3a] dark:text-slate-100" htmlFor="subject">
                    {t('contact.subject')}
                  </label>
                  <input className={inputClass} id="subject" name="subject" type="text" required />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#0b1f3a] dark:text-slate-100" htmlFor="message">
                  {t('contact.message')}
                </label>
                <textarea
                  className="min-h-36 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  id="message"
                  name="message"
                  required
                />
              </div>

              <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">{t('contact.privacyNote')}</p>
              {status ? (
                <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" role="status">
                  {status}
                </p>
              ) : null}

              <button
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0b1f3a] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm outline-none transition hover:bg-[#16365e] focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:bg-orange-500 dark:text-slate-950 dark:hover:bg-orange-400"
                type="submit"
              >
                <span>{t('contact.prepare')}</span>
                <ArrowRight aria-hidden="true" size={18} className="rtl:rotate-180" />
              </button>
            </form>
          </div>
        </section>
      </PageShell>
    </>
  )
}

export default ContactPage
