import SmartImage from '../common/SmartImage'
import Reveal from '../common/Reveal'
import { useLanguage } from '../../context/LanguageContext'

/** Sample story card, always labelled as sample content. */
export default function StoryCard({ story, index = 0, full = false }) {
  const { t } = useLanguage()
  const k = `stories.items.${story.id}`
  return (
    <Reveal delay={Math.min(index, 3) * 0.07} className="h-full">
      <article className="card flex h-full flex-col overflow-hidden">
        <div className="relative">
          <SmartImage name={story.image} className="aspect-[16/10]" />
          <span className="badge absolute left-3 top-3 bg-saffron text-navy-dark shadow">{t('stories.sampleTag')}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <span className="text-xs font-semibold text-forest-dark">{t(`${k}.category`)}</span>
          <h3 className="mt-1 text-lg font-bold">{t(`${k}.title`)}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{full ? t(`${k}.body`) : t(`${k}.excerpt`)}</p>
        </div>
      </article>
    </Reveal>
  )
}
