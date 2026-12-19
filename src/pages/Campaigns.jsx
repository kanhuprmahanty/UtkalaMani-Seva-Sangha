import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/common/PageHero'
import FilterChips from '../components/common/FilterChips'
import DemoNotice from '../components/common/DemoNotice'
import CampaignCard from '../components/campaigns/CampaignCard'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import { useCampaigns } from '../context/CampaignContext'
import { CAMPAIGN_FILTERS } from '../data/campaigns'
import { matchesFilter } from '../utils/campaign'

export default function Campaigns() {
  const { t } = useLanguage()
  const { campaigns } = useCampaigns()
  const [params] = useSearchParams()
  const initial = CAMPAIGN_FILTERS.includes(params.get('filter')) ? params.get('filter') : 'all'
  const [filter, setFilter] = useState(initial)
  useDocumentMeta(t('meta.campaigns.title'), t('meta.campaigns.desc'))

  const list = campaigns.filter((c) => matchesFilter(c, filter))

  return (
    <>
      <PageHero title={t('campaigns.title')} text={t('campaigns.intro')} crumbs={[{ label: t('nav.campaigns') }]} />
      <section className="section">
        <div className="container-x">
          <DemoNotice className="mx-auto mb-8 max-w-3xl">{t('campaigns.demoNotice')}</DemoNotice>
          <FilterChips options={CAMPAIGN_FILTERS} value={filter} onChange={setFilter} labelFor={(id) => t(`campaigns.filters.${id}`)} ariaLabel={t('campaigns.filtersLabel')} />
          <p className="mt-5 text-center text-sm text-muted" aria-live="polite">{t('campaigns.count', { count: list.length })}</p>
          {list.length ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((c, i) => (
                <CampaignCard key={c.id} campaign={c} index={i} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-center text-muted">{t('campaigns.empty')}</p>
          )}
        </div>
      </section>
    </>
  )
}
