import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Clock } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import SmartImage from '../components/common/SmartImage'
import SectionHeading from '../components/common/SectionHeading'
import DemoNotice from '../components/common/DemoNotice'
import ProgressBar from '../components/campaigns/ProgressBar'
import CampaignCard from '../components/campaigns/CampaignCard'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import { useCampaigns } from '../context/CampaignContext'
import { formatINR } from '../utils/format'

export default function CampaignDetails() {
  const { id } = useParams()
  const { t } = useLanguage()
  const { getCampaign, campaigns } = useCampaigns()
  const c = getCampaign(id)
  useDocumentMeta(c ? t(`campaigns.items.${c.id}.title`) : t('campaigns.details.notFound'), c ? t(`campaigns.items.${c.id}.desc`) : '')

  if (!c) {
    return (
      <section className="section">
        <div className="container-x text-center">
          <h1 className="text-3xl font-bold">{t('campaigns.details.notFound')}</h1>
          <p className="mt-3 text-muted">{t('campaigns.details.notFoundText')}</p>
          <Link to="/campaigns" className="btn-primary mt-6">{t('campaigns.details.back')}</Link>
        </div>
      </section>
    )
  }

  const k = `campaigns.items.${c.id}`
  const completed = c.status === 'completed'
  const upcoming = c.status === 'upcoming'
  const others = campaigns.filter((o) => o.id !== c.id && o.status === 'active').slice(0, 3)

  return (
    <>
      <PageHero title={t(`${k}.title`)} text={t(`${k}.desc`)} crumbs={[{ label: t('nav.campaigns'), to: '/campaigns' }, { label: t(`campaigns.filters.${c.category}`) }]} />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SmartImage name={c.image} eager className="aspect-[16/10] rounded-2xl shadow-card" />
            <h2 className="mt-8 text-2xl font-bold">{t('campaigns.details.about')}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t(`${k}.details`)}</p>
            <h3 className="mt-8 text-lg font-bold">{t('campaigns.details.funds')}</h3>
            <p className="mt-2 leading-relaxed text-muted">{t('campaigns.details.fundsText')}</p>
          </div>

          <aside className="card h-fit p-6 lg:sticky lg:top-28">
            <span className={`badge ${completed ? 'bg-saffron text-navy-dark' : upcoming ? 'bg-navy text-white' : 'bg-forest text-white'}`}>
              {completed ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : upcoming ? <Clock className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              {t(`campaigns.status.${c.status}`)}
            </span>
            {upcoming ? (
              <p className="mt-4 rounded-lg bg-mist px-3 py-3 text-sm text-navy">{t('campaigns.upcomingNote')}</p>
            ) : (
              <>
                <p className="mt-4 text-3xl font-extrabold text-navy">{formatINR(c.raised)}</p>
                <p className="text-sm text-muted">{t('campaigns.raised')} · {t('campaigns.target')} {formatINR(c.target)}</p>
                <div className="mt-4"><ProgressBar value={completed ? 100 : c.progress} completed={completed} label={t('campaigns.progress')} /></div>
                <p className="mt-2 text-sm font-semibold text-forest-dark">{t('campaigns.percentComplete', { value: completed ? 100 : c.progress })}</p>
                {!completed && <p className="mt-1 text-sm text-muted">{t('campaigns.remaining')}: {formatINR(c.target - c.raised)}</p>}
              </>
            )}
            {completed && <p className="mt-4 flex gap-2 rounded-lg bg-saffron-light px-3 py-2.5 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-saffron-dark" aria-hidden="true" />{t('campaigns.completedThanks')}</p>}
            {c.status === 'active' && <Link to={`/donate?campaign=${c.id}`} className="btn-green mt-5 w-full">{t('common.donateNow')}</Link>}
            <DemoNotice className="mt-5">{t('campaigns.demoNotice')}</DemoNotice>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section-soft">
          <div className="container-x">
            <SectionHeading title={t('campaigns.details.other')} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o, i) => <CampaignCard key={o.id} campaign={o} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
