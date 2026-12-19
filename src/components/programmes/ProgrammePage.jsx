import { Link } from 'react-router-dom'
import { CheckCircle2, HandHeart } from 'lucide-react'
import PageHero from '../common/PageHero'
import SectionHeading from '../common/SectionHeading'
import SmartImage from '../common/SmartImage'
import Reveal from '../common/Reveal'
import Icon from '../common/Icon'
import CampaignCard from '../campaigns/CampaignCard'
import ProgrammeCard from './ProgrammeCard'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLanguage } from '../../context/LanguageContext'
import { useCampaigns } from '../../context/CampaignContext'
import { PROGRAMMES, getProgramme } from '../../data/programmes'

/** One template, six programme pages. Content comes from translations + data/programmes.js */
export default function ProgrammePage({ id }) {
  const { t } = useLanguage()
  const { campaigns } = useCampaigns()
  const programme = getProgramme(id)
  const title = t(`programmes.${id}.title`)
  useDocumentMeta(title, t(`programmes.${id}.short`))

  const related = campaigns.filter((c) => c.category === programme.category).slice(0, 3)
  const items = t(`programmes.${id}.items`)
  const others = PROGRAMMES.filter((p) => p.id !== id).slice(0, 3)

  return (
    <>
      <PageHero
        title={title}
        text={t(`programmes.${id}.intro`)}
        image={programme.image}
        crumbs={[{ label: t('nav.work'), to: '/our-work' }, { label: title }]}
      >
        <Link to="/donate" className="btn-saffron">{t('common.donateNow')}</Link>
        <Link to="/volunteer" className="btn-ghost-light">{t('programmes.volunteerHere')}</Link>
      </PageHero>

      <section className="section">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest text-white">
                <Icon name={programme.icon} className="h-5 w-5" />
              </span>
              {t('programmes.whatWeDo')}
            </h2>
            <ul className="mt-6 space-y-3">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl bg-mist px-4 py-3 text-[15px]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-4">
            <SmartImage name={programme.gallery[0]} className="aspect-[16/10] rounded-2xl shadow-card" />
            <div className="grid grid-cols-2 gap-4">
              <SmartImage name={programme.gallery[1]} className="aspect-square rounded-2xl shadow-card" />
              <div className="flex flex-col justify-center rounded-2xl bg-navy p-5 text-white">
                <HandHeart className="h-8 w-8 text-saffron" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold !text-white">{t('programmes.howToHelp')}</h3>
                <p className="mt-1 text-sm text-white/85">{t(`programmes.${id}.help`)}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-x">
          <SectionHeading title={t('programmes.related')} />
          {related.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c, i) => (
                <CampaignCard key={c.id} campaign={c} index={i} />
              ))}
            </div>
          ) : (
            <p className="mx-auto max-w-xl text-center text-muted">{t('programmes.noRelated')}</p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/donate" className="btn-green">{t('programmes.supportThis')}</Link>
            <Link to="/campaigns" className="btn-outline">{t('common.viewAllCampaigns')}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title={t('programmes.others')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p, i) => (
              <ProgrammeCard key={p.id} programme={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
