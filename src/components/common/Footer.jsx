
import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { SocialIcons } from './GetConnected'
import { useLanguage } from '../../context/LanguageContext'
import siteConfig from '../../config/siteConfig'

const linkClass =
  'inline-block py-1 text-xs sm:text-sm text-white/75 transition-colors hover:text-saffron hover:underline'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const quick = [
    ['/', 'nav.home'],
    ['/about', 'nav.aboutUs'],
    ['/our-work', 'nav.work'],
    ['/campaigns', 'nav.campaigns'],
    ['/impact-stories', 'nav.stories'],
    ['/gallery', 'nav.gallery'],
  ]

  const involve = [
    ['/donate', 'nav.donate'],
    ['/volunteer', 'nav.volunteer'],
    ['/our-work/education-support', 'footer.supportEducation'],
    ['/our-work/food-nutrition', 'programmes.food.title'],
    ['/our-work/healthcare-support', 'programmes.healthcare.title'],
  ]

  return (
    <footer className="bg-navy-dark text-white">

      {/* Main Footer */}
      <div className="container-x grid grid-cols-2 items-start gap-x-4 gap-y-6 py-6 sm:gap-x-8 sm:gap-y-7 sm:py-8 lg:grid-cols-4 lg:gap-8 lg:py-9">

        {/* 1. Organization */}
        <div className="min-w-0">

          <Link
            to="/"
            className="inline-flex items-center"
            aria-label={t('brand.name')}
          >
            <Logo className="h-11 w-11 sm:h-14 sm:w-14" />
          </Link>

          <h2 className="mt-2 text-xs font-bold text-white sm:text-sm">
            {t('brand.name')}
          </h2>

          <p className="mt-1.5 text-[11px] leading-5 text-white/70 sm:text-xs sm:leading-6">
            {t('brand.intro')}
          </p>

          <h3 className="mb-2 mt-3 text-[10px] font-bold uppercase tracking-wider text-saffron sm:text-xs">
            {t('footer.follow')}
          </h3>

          <SocialIcons />

        </div>

        {/* 2. Quick Links */}
        <nav
          aria-label={t('footer.quick')}
          className="min-w-0"
        >

          <h2 className="mb-2 text-xs font-bold text-white sm:text-sm">
            {t('footer.quick')}
          </h2>

          <ul className="space-y-0.5">
            {quick.map(([to, key]) => (
              <li key={to}>
                <Link to={to} className={linkClass}>
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>

        </nav>

        {/* 3. Get Involved */}
        <nav
          aria-label={t('footer.involve')}
          className="min-w-0"
        >

          <h2 className="mb-2 text-xs font-bold text-white sm:text-sm">
            {t('footer.involve')}
          </h2>

          <ul className="space-y-0.5">
            {involve.map(([to, key]) => (
              <li key={to}>
                <Link to={to} className={linkClass}>
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>

        </nav>

        {/* 4. Contact */}
        <div className="min-w-0">

          <h2 className="mb-2 text-xs font-bold text-white sm:text-sm">
            {t('footer.contact')}
          </h2>

          <ul className="space-y-3 text-[11px] text-white/75 sm:text-xs">

            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />

              <span className="min-w-0 leading-5">
                <span className="block font-semibold text-white">
                  {t('brand.name')}
                </span>
                {t('brand.locationShort')}
              </span>
            </li>

            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="min-w-0 break-all hover:text-saffron hover:underline"
              >
                {siteConfig.contact.email}
              </a>
            </li>

            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />

              <a
                href={siteConfig.contact.phoneHref}
                className="min-w-0 break-all hover:text-saffron hover:underline"
              >
                {siteConfig.contact.phone}
              </a>
            </li>

          </ul>

        </div>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 bg-black/10">

        <div className="container-x flex flex-col items-center justify-between gap-2 py-3 text-center sm:flex-row sm:text-left">

          <p className="text-[10px] leading-5 text-white/60 sm:text-xs">
            © {year} {t('brand.name')} · {t('brand.domain')}.
            {' '}{t('footer.rights')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] text-white/65 sm:gap-x-5 sm:text-xs">

            <Link
              to="/privacy-policy"
              className="hover:text-saffron hover:underline"
            >
              {t('meta.privacy.title')}
            </Link>

            <Link
              to="/terms-and-conditions"
              className="hover:text-saffron hover:underline"
            >
              {t('meta.terms.title')}
            </Link>

            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
              className="inline-flex items-center gap-1 hover:text-saffron"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {t('common.backToTop')}
            </button>

          </div>

        </div>

      </div>

    </footer>
  )
}
