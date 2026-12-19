import PageHero from './PageHero'
import DemoNotice from './DemoNotice'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLanguage } from '../../context/LanguageContext'

/** Shared layout for Privacy Policy and Terms. `kind` = 'privacy' | 'terms'. */
export default function LegalPage({ kind }) {
  const { t } = useLanguage()
  useDocumentMeta(t(`meta.${kind}.title`), t(`meta.${kind}.desc`))
  const sections = t(`legal.${kind}.sections`)
  return (
    <>
      <PageHero title={t(`legal.${kind}.title`)} text={t(`legal.${kind}.intro`)} crumbs={[{ label: t(`legal.${kind}.title`) }]} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <DemoNotice className="mb-8">{t('legal.draftNote')}</DemoNotice>
          <p className="mb-6 text-sm text-muted">{t('legal.updated')}</p>
          <div className="space-y-7">
            {sections.map((s, i) => (
              <div key={s.title}>
                <h2 className="text-xl font-bold">{i + 1}. {s.title}</h2>
                <p className="mt-2 leading-relaxed text-ink/90">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
