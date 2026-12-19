import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'
import DemoNotice from '../common/DemoNotice'
import CampaignCard from '../campaigns/CampaignCard'
import { useCampaigns } from '../../context/CampaignContext'
import { useLanguage } from '../../context/LanguageContext'

export default function CampaignsPreview() {
  const { t } = useLanguage()
  const { campaigns } = useCampaigns()
  const featured = campaigns.filter((c) => c.status === 'active').slice(0, 3)
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t('home.campaigns.eyebrow')} title={t('home.campaigns.title')} text={t('home.campaigns.text')} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => (
            <CampaignCard key={c.id} campaign={c} index={i} />
          ))}
        </div>
        <DemoNotice className="mx-auto mt-8 max-w-2xl">{t('home.campaigns.demoNote')}</DemoNotice>
        <div className="mt-6 text-center">
          <Link to="/campaigns" className="btn-primary">{t('common.viewAllCampaigns')}</Link>
        </div>
      </div>
    </section>
  )
}
