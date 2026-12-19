import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SmartImage from '../common/SmartImage'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import { useLanguage } from '../../context/LanguageContext'

export default function ProgrammeCard({ programme, index = 0 }) {
  const { t } = useLanguage()
  const { id, image, icon, path } = programme
  return (
    <Reveal delay={Math.min(index, 3) * 0.07} className="h-full">
      <article className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift">
        <div className="relative">
          <SmartImage name={image} className="aspect-[16/10]" imgClassName="transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute -bottom-5 left-5 grid h-11 w-11 place-items-center rounded-xl bg-forest text-white shadow-card">
            <Icon name={icon} className="h-5 w-5" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 pt-8">
          <h3 className="text-lg font-bold">{t(`programmes.${id}.title`)}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t(`programmes.${id}.short`)}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to={path} className="btn-primary btn-sm flex-1">
              {t('common.learnMore')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/donate" className="btn-outline btn-sm">{t('common.donateNow')}</Link>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
