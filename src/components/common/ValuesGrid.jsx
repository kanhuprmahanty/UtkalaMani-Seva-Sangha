import { Eye, Heart, HeartHandshake, Scale, Sprout, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { useLanguage } from '../../context/LanguageContext'

const ICONS = [HeartHandshake, Scale, Eye, Heart, Users, Sprout]

export default function ValuesGrid({ soft = false }) {
  const { t } = useLanguage()
  return (
    <section className={`section ${soft ? 'section-soft' : ''}`}>
      <div className="container-x">
        <SectionHeading title={t('values.title')} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t('values.items').map((v, i) => {
            const Ico = ICONS[i]
            return (
              <Reveal key={v.title} delay={(i % 3) * 0.07}>
                <div className="card h-full p-6 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest-light text-forest-dark">
                    <Ico className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{v.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
