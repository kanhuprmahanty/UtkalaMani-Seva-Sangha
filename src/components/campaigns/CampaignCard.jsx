import { Link } from 'react-router-dom'
import { CheckCircle2, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import SmartImage from '../common/SmartImage'
import ProgressBar from './ProgressBar'
import { useLanguage } from '../../context/LanguageContext'
import { formatINR } from '../../utils/format'

const STATUS_STYLE = {
  active: 'bg-forest text-white',
  completed: 'bg-saffron text-navy-dark',
  upcoming: 'bg-navy text-white',
}

/** Reusable, data-driven campaign card. Handles active / completed / upcoming states. */
export default function CampaignCard({ campaign, index = 0 }) {
  const { t } = useLanguage()
  const { id, image, target, raised, progress, status } = campaign
  const title = t(`campaigns.items.${id}.title`)
  const completed = status === 'completed'
  const upcoming = status === 'upcoming'

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index, 3) * 0.07 }}
      className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift"
    >
      <div className="relative">
        <SmartImage name={image} className="aspect-[16/10]" imgClassName="transition-transform duration-500 group-hover:scale-105" />
        <span className={`badge absolute left-3 top-3 shadow ${STATUS_STYLE[status]}`}>
          {completed && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
          {upcoming && <Clock className="h-3.5 w-3.5" aria-hidden="true" />}
          {t(`campaigns.status.${status}`)}
        </span>
        <span className="badge absolute right-3 top-3 bg-white/95 text-navy shadow">{t(`campaigns.filters.${campaign.category}`)}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug">
          <Link to={`/campaigns/${id}`} className="hover:text-forest-dark">{title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t(`campaigns.items.${id}.desc`)}</p>

        {upcoming ? (
          <p className="mt-4 rounded-lg bg-mist px-3 py-2.5 text-sm text-navy">{t('campaigns.upcomingNote')}</p>
        ) : (
          <div className="mt-4">
            <div className="mb-2 flex items-end justify-between text-sm">
              <span className="font-semibold text-forest-dark">{t('campaigns.percentComplete', { value: completed ? 100 : progress })}</span>
              <span className="text-xs text-muted">{t('common.demoData')}</span>
            </div>
            <ProgressBar value={completed ? 100 : progress} completed={completed} label={t('campaigns.progress')} />
            <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-xs text-muted">{t('campaigns.raised')}</dt>
                <dd className="font-semibold text-ink">{formatINR(raised)}</dd>
              </div>
              <div className="text-right">
                <dt className="text-xs text-muted">{t('campaigns.target')}</dt>
                <dd className="font-semibold text-ink">{formatINR(target)}</dd>
              </div>
            </dl>
          </div>
        )}

        {completed && (
          <p className="mt-3 flex items-start gap-2 rounded-lg bg-saffron-light px-3 py-2 text-sm text-ink">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-saffron-dark" aria-hidden="true" />
            {t('campaigns.completedThanks')}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {status === 'active' && (
            <Link to={`/donate?campaign=${id}`} className="btn-green btn-sm flex-1">
              {t('common.donateNow')}
            </Link>
          )}
          <Link to={`/campaigns/${id}`} className="btn-outline btn-sm flex-1">
            {t('common.viewDetails')}
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
