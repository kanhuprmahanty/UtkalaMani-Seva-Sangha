import { Link } from 'react-router-dom'
import { ClipboardList, HandHeart, LineChart, Search } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import { useLanguage } from '../../context/LanguageContext'

const STEP_ICONS = [Search, ClipboardList, HandHeart, LineChart]

export default function HowWeWork({ showButton = true, id = 'how-we-work' }) {
  const { t } = useLanguage()
  const steps = t('home.how.steps')
  return (
    <section id={id} className="section section-soft scroll-mt-24">
      <div className="container-x">
        <SectionHeading eyebrow={t('home.how.eyebrow')} title={t('home.how.title')} text={t('home.how.text')} />
        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => {
            const Ico = STEP_ICONS[i]
            return (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="card relative p-6 pt-9 text-center">
                <span className="absolute -top-4 left-1/2 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-saffron text-sm font-bold text-navy-dark">{i + 1}</span>
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-light text-forest-dark">
                  <Ico className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            )
          })}
        </ol>
        {showButton && (
          <div className="mt-10 text-center">
            <Link to="/about#approach" className="btn-primary">{t('common.learnMore')}</Link>
          </div>
        )}
      </div>
    </section>
  )
}
