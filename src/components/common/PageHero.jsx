import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import SmartImage from './SmartImage'
import { useLanguage } from '../../context/LanguageContext'

/** Inner-page banner. Optional background photo and breadcrumb trail. */
export default function PageHero({ title, text, image, crumbs = [], children, tone = 'navy' }) {
  const { t } = useLanguage()
  const bg = tone === 'green' ? 'bg-forest-dark' : 'bg-navy'
  return (
    <section className={`relative isolate overflow-hidden ${bg} text-white`}>
      {image && (
        <>
          <SmartImage name={image} className="absolute inset-0 -z-20 h-full w-full" eager />
          <div className="absolute inset-0 -z-10 bg-navy-dark/80" aria-hidden="true" />
        </>
      )}
      {!image && (
        <div
          className="absolute inset-0 -z-10 opacity-[.08]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '22px 22px' }}
          aria-hidden="true"
        />
      )}
      <div className="container-x py-12 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-white/80">
          <Link to="/" className="hover:text-white hover:underline">{t('common.breadcrumbHome')}</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="inline-flex items-center gap-1">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              {c.to ? <Link to={c.to} className="hover:text-white hover:underline">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl text-3xl font-bold !text-white sm:text-4xl lg:text-5xl"
        >
          {title}
        </motion.h1>
        <span className="mt-4 block h-1 w-16 rounded-full bg-saffron" />
        {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{text}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}
