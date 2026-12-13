import { Cookie, Database, ExternalLink, FileCheck2, Mail } from 'lucide-react'
import PageHead from '../components/PageHead'
import PageShell from '../components/PageShell'
import { useSitePreferences } from '../context/SitePreferences'

function PrivacyPage() {
  const { t } = useSitePreferences()

  const sections = [
    { icon: Database, title: t('privacy.collectionTitle'), text: t('privacy.collectionText') },
    { icon: Mail, title: t('privacy.emailTitle'), text: t('privacy.emailText') },
    { icon: Cookie, title: t('privacy.analyticsTitle'), text: t('privacy.analyticsText') },
    { icon: ExternalLink, title: t('privacy.linksTitle'), text: t('privacy.linksText') },
    { icon: FileCheck2, title: t('privacy.updatesTitle'), text: t('privacy.updatesText') },
  ]

  return (
    <>
      <PageHead
        title="Privacy Policy"
        canonicalPath="/privacy-policy"
        description="Privacy information for the STROMAS website and email contact form."
        keywords={['STROMAS privacy policy', 'website privacy', 'email enquiry privacy', 'personal information']}
      />
      <PageShell>
        <section className="bg-architectural-grid border-b border-slate-200/80 bg-[#f8f5ef] py-16 dark:border-slate-800 dark:bg-[#091526] md:py-24" aria-labelledby="privacy-title">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px]">
            <div className="max-w-[820px]">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-1.5 w-6 rounded-full bg-orange-500" aria-hidden="true" />
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">{t('privacy.kicker')}</p>
              </div>
              <h1 id="privacy-title" className="font-display text-4xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-6xl">
                {t('privacy.title')}
              </h1>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-label={t('privacy.sectionLabel')}>
          <div className="mx-auto grid w-[calc(100%-32px)] max-w-[920px] gap-5">
            {sections.map((section, idx) => {
              const Icon = section.icon
              return (
                <article
                  key={section.title}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-start sm:gap-6 md:p-8"
                >
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-950/60 dark:text-orange-400">
                    <Icon aria-hidden="true" size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                      0{idx + 1}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-[#0b1f3a] dark:text-slate-100 md:text-2xl">
                      {section.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-slate-300 md:text-base">
                      {section.text}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </PageShell>
    </>
  )
}

export default PrivacyPage
