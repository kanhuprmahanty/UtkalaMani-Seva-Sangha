import { Eye, Target } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import ValuesGrid from '../components/common/ValuesGrid'
import CtaBand from '../components/home/CtaBand'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'

export default function MissionVision() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.mission.title'), t('meta.mission.desc'))
  return (
    <>
      <PageHero title={t('mission.title')} text={t('mission.intro')} crumbs={[{ label: t('nav.about'), to: '/about' }, { label: t('nav.missionVision') }]} />
      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full border-t-4 border-t-navy p-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-white"><Target className="h-7 w-7" aria-hidden="true" /></span>
              <h2 className="mt-5 text-2xl font-bold">{t('mission.missionTitle')}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink/90">{t('mission.missionText')}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card h-full border-t-4 border-t-forest p-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-white"><Eye className="h-7 w-7" aria-hidden="true" /></span>
              <h2 className="mt-5 text-2xl font-bold">{t('mission.visionTitle')}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink/90">{t('mission.visionText')}</p>
            </div>
          </Reveal>
        </div>
      </section>
      <ValuesGrid soft />
      <CtaBand />
    </>
  )
}
