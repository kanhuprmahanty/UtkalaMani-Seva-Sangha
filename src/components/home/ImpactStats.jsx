import SectionHeading from '../common/SectionHeading'
import Counter from '../common/Counter'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import DemoNotice from '../common/DemoNotice'
import siteConfig from '../../config/siteConfig'
import { useLanguage } from '../../context/LanguageContext'

export default function ImpactStats() {
  const { t } = useLanguage()
  return (
    <section className="section bg-navy text-white">
      <div className="container-x">
        <SectionHeading light eyebrow={t('impact.eyebrow')} title={t('impact.title')} text={t('impact.text')} />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {siteConfig.impact.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.06} className="text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-white/20 bg-white/10 text-saffron">
                <Icon name={m.icon} className="h-8 w-8" />
              </div>
              <p className="mt-4 text-3xl font-extrabold text-white">
                <Counter value={m.value} />
              </p>
              <p className="mt-1 text-sm text-white/85">{t(`impact.labels.${m.id}`)}</p>
            </Reveal>
          ))}
        </div>
        <DemoNotice className="mx-auto mt-10 max-w-2xl">{t('impact.demoNote')}</DemoNotice>
      </div>
    </section>
  )
}
