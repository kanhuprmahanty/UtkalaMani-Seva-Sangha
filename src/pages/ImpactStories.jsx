import PageHero from '../components/common/PageHero'
import DemoNotice from '../components/common/DemoNotice'
import StoryCard from '../components/home/StoryCard'
import CtaBand from '../components/home/CtaBand'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import { STORIES } from '../data/stories'

export default function ImpactStories() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.stories.title'), t('meta.stories.desc'))
  return (
    <>
      <PageHero title={t('stories.title')} text={t('stories.intro')} crumbs={[{ label: t('nav.stories') }]} />
      <section className="section">
        <div className="container-x">
          <DemoNotice className="mx-auto mb-8 max-w-3xl">{t('stories.sampleBanner')}</DemoNotice>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STORIES.map((s, i) => <StoryCard key={s.id} story={s} index={i} full />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
