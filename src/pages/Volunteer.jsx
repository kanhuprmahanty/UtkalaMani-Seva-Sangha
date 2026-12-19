import { CheckCircle2, Heart, Sparkles, Users, Handshake } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import Icon from '../components/common/Icon'
import VolunteerForm from '../components/volunteer/VolunteerForm'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'

const WHY_ICONS = [Heart, Sparkles, Users, Handshake]
const OPP = [
  ['education', 'GraduationCap'], ['food', 'Utensils'], ['women', 'Sprout'], ['healthcare', 'Stethoscope'],
  ['elderly', 'HeartHandshake'], ['awareness', 'Users'], ['digital', 'Sparkles'], ['events', 'Users'],
]

export default function Volunteer() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.volunteer.title'), t('meta.volunteer.desc'))
  return (
    <>
      <PageHero title={t('volunteer.title')} text={t('volunteer.intro')} image="volunteers2" crumbs={[{ label: t('nav.involve') }, { label: t('nav.volunteer') }]}>
        <a href="#volunteer-form" className="btn-saffron">{t('volunteer.form.title')}</a>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHeading title={t('volunteer.why.title')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t('volunteer.why.items').map((w, i) => {
              const Ico = WHY_ICONS[i]
              return (
                <Reveal key={w.title} delay={i * 0.07}>
                  <div className="card h-full p-6 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest-light text-forest-dark"><Ico className="h-7 w-7" aria-hidden="true" /></span>
                    <h3 className="mt-4 font-bold">{w.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{w.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-x">
          <SectionHeading title={t('volunteer.opportunities.title')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OPP.map(([id, icon], i) => (
              <Reveal key={id} delay={(i % 4) * 0.06}>
                <div className="card h-full p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white"><Icon name={icon} className="h-5 w-5" /></span>
                  <h3 className="mt-3 text-base font-bold">{t(`volunteer.opportunities.items.${id}.title`)}</h3>
                  <p className="mt-1.5 text-sm text-muted">{t(`volunteer.opportunities.items.${id}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-7">
              <h2 className="text-xl font-bold">{t('volunteer.responsibilities.title')}</h2>
              <ul className="mt-4 space-y-3">
                {t('volunteer.responsibilities.items').map((r) => (
                  <li key={r} className="flex gap-3 text-sm"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />{r}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card h-full border-t-4 border-t-saffron p-7">
              <h2 className="text-xl font-bold">{t('volunteer.guidelines.title')}</h2>
              <ol className="mt-4 space-y-3">
                {t('volunteer.guidelines.items').map((g, i) => (
                  <li key={g} className="flex gap-3 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5">{g}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="volunteer-form" className="section section-soft scroll-mt-24">
        <div className="container-x max-w-3xl">
          <div className="card p-5 sm:p-8">
            <h2 className="text-2xl font-bold">{t('volunteer.form.title')}</h2>
            <p className="mb-6 mt-1 text-sm text-muted">{t('volunteer.form.text')}</p>
            <VolunteerForm />
          </div>
        </div>
      </section>
    </>
  )
}
