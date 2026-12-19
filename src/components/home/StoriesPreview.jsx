import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'
import DemoNotice from '../common/DemoNotice'
import StoryCard from './StoryCard'
import { STORIES } from '../../data/stories'
import { useLanguage } from '../../context/LanguageContext'

export default function StoriesPreview() {
  const { t } = useLanguage()
  return (
    <section className="section section-soft">
      <div className="container-x">
        <SectionHeading eyebrow={t('home.stories.eyebrow')} title={t('home.stories.title')} text={t('home.stories.text')} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STORIES.slice(0, 3).map((s, i) => (
            <StoryCard key={s.id} story={s} index={i} />
          ))}
        </div>
        <DemoNotice className="mx-auto mt-8 max-w-2xl">{t('stories.sampleBanner')}</DemoNotice>
        <div className="mt-6 text-center">
          <Link to="/impact-stories" className="btn-outline">{t('common.viewAll')}</Link>
        </div>
      </div>
    </section>
  )
}
