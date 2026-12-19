import { CheckCircle2, Compass, ShieldCheck } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import SmartImage from '../components/common/SmartImage'
import Reveal from '../components/common/Reveal'
import ValuesGrid from '../components/common/ValuesGrid'
import HowWeWork from '../components/home/HowWeWork'
import CtaBand from '../components/home/CtaBand'
import DemoNotice from '../components/common/DemoNotice'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import siteConfig from '../config/siteConfig'

export default function About() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.about.title'), t('meta.about.desc'))
  const org = siteConfig.organisation
  const rows = [
    ['name', t('brand.name')],
    ['location', t('brand.location')],
    ['registration', org.registrationNumber],
    ['established', org.yearEstablished],
    ['status', org.legalStatus],
    ['tax', org.taxExemptionStatus],
  ]

  return (
    <>
      <PageHero title={t('about.title')} text={t('about.intro')} crumbs={[{ label: t('nav.about') }]} />

      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">{t('about.story.title')}</span>
            <h2 className="text-2xl font-bold sm:text-3xl">{t('about.story.title')}</h2>
            {t('about.story.text').map((para) => (
              <p key={para} className="mt-4 leading-relaxed text-muted">{para}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <SmartImage name="community" className="aspect-[4/3] rounded-2xl shadow-card" />
          </Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-7">
              <Compass className="h-8 w-8 text-forest" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-bold">{t('about.purpose.title')}</h2>
              <p className="mt-2 leading-relaxed text-muted">{t('about.purpose.text')}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card h-full p-7">
              <ShieldCheck className="h-8 w-8 text-forest" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-bold">{t('about.commitment.title')}</h2>
              <p className="mt-2 text-muted">{t('about.commitment.text')}</p>
              <ul className="mt-3 space-y-2">
                {t('about.commitment.points').map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <ValuesGrid />

      <section id="approach" className="scroll-mt-24 bg-white pt-4">
        <div className="container-x">
          <SectionHeading title={t('about.approach.title')} text={t('about.approach.text')} />
        </div>
      </section>
      <HowWeWork showButton={false} id="how" />

      <section className="section">
        <div className="container-x grid items-start gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-3xl">{t('about.community.title')}</h2>
            <p className="mt-3 text-muted">{t('about.community.text')}</p>
            <ul className="mt-4 space-y-2.5">
              {t('about.community.points').map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card p-6">
              <h2 className="text-lg font-bold">{t('about.details.title')}</h2>
              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                {rows.map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2 py-2.5">
                    <dt className="text-muted">{t(`about.details.labels.${k}`)}</dt>
                    <dd className={`text-right font-medium ${v ? '' : 'italic text-muted'}`}>{v || t('common.tbd')}</dd>
                  </div>
                ))}
              </dl>
              <DemoNotice className="mt-4">{t('about.details.note')}</DemoNotice>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
