import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'
import ProgrammeCard from '../programmes/ProgrammeCard'
import { PROGRAMMES } from '../../data/programmes'
import { useLanguage } from '../../context/LanguageContext'

export default function ProgrammesSection({ withHeading = true }) {
  const { t } = useLanguage()
  return (
    <section className="section" aria-labelledby="programmes-heading">
      <div className="container-x">
        {withHeading && (
          <SectionHeading eyebrow={t('home.programmes.eyebrow')} title={t('home.programmes.title')} text={t('home.programmes.text')} />
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((p, i) => (
            <ProgrammeCard key={p.id} programme={p} index={i} />
          ))}
        </div>
        {withHeading && (
          <div className="mt-10 text-center">
            <Link to="/our-work" className="btn-outline">{t('common.viewAll')}</Link>
          </div>
        )}
      </div>
    </section>
  )
}
