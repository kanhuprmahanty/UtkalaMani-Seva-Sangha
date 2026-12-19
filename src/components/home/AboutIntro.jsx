import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Reveal from '../common/Reveal'
import SmartImage from '../common/SmartImage'
import { useLanguage } from '../../context/LanguageContext'

export default function AboutIntro() {
  const { t } = useLanguage()
  return (
    <section className="section section-soft">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="grid grid-cols-5 gap-4">
          <SmartImage name="volunteers" className="col-span-3 aspect-[4/5] rounded-2xl shadow-card" />
          <SmartImage name="education3" className="col-span-2 mt-10 aspect-[3/4] rounded-2xl shadow-card" />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="eyebrow">{t('home.about.eyebrow')}</span>
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">{t('home.about.title')}</h2>
          <p className="mt-4 leading-relaxed text-muted">{t('home.about.text')}</p>
          <ul className="mt-5 space-y-2.5">
            {t('home.about.points').map((p) => (
              <li key={p} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-forest" aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/about" className="btn-primary">{t('common.learnMore')}</Link>
            <Link to="/mission-vision" className="btn-outline">{t('nav.missionVision')}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
