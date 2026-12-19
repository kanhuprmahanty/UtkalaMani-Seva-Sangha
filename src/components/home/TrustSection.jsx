import { Eye, Gift, Lock, Mail, Target, Users } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import { useLanguage } from '../../context/LanguageContext'

const ICONS = [Gift, Target, Eye, Users, Lock, Mail]

export default function TrustSection() {
  const { t } = useLanguage()
  const items = t('home.trust.items')
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t('home.trust.eyebrow')} title={t('home.trust.title')} text={t('home.trust.text')} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => {
            const Ico = ICONS[i]
            return (
              <Reveal key={it.title} delay={(i % 3) * 0.07}>
                <div className="card h-full border-t-4 border-t-forest p-6">
                  <Ico className="h-7 w-7 text-navy" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
