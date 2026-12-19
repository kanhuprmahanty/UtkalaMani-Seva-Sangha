import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal'
import { useLanguage } from '../../context/LanguageContext'

export default function CtaBand({ title, text }) {
  const { t } = useLanguage()
  return (
    <section className="bg-forest-dark py-14 text-white">
      <Reveal className="container-x text-center">
        <h2 className="mx-auto max-w-3xl text-2xl font-bold !text-white sm:text-3xl">{title || t('home.cta.title')}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/90">{text || t('home.cta.text')}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/donate" className="btn-saffron px-6">{t('common.donateNow')}</Link>
          <Link to="/volunteer" className="btn-ghost-light px-6">{t('nav.volunteer')}</Link>
        </div>
      </Reveal>
    </section>
  )
}
