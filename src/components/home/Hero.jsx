import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HeartHandshake, MapPin } from 'lucide-react'
import SmartImage from '../common/SmartImage'
import { useLanguage } from '../../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="relative isolate overflow-hidden bg-navy-dark text-white">
      <SmartImage name="hero" eager className="absolute inset-0 -z-20 h-full w-full" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/40" aria-hidden="true" />
      <div className="container-x py-16 sm:py-24 lg:py-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden="true" /> {t('hero.badge')}
          </span>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight !text-white sm:text-5xl lg:text-[3.4rem]">{t('hero.title')}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{t('hero.text')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/donate" className="btn-saffron px-6">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" /> {t('hero.donate')}
            </Link>
            <Link to="/our-work" className="btn-ghost-light px-6">{t('hero.explore')}</Link>
            <Link to="/volunteer" className="btn-ghost-light px-6">{t('hero.volunteer')}</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
