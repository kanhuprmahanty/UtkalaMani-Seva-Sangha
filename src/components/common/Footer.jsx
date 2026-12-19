import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { SocialIcons } from './GetConnected'
import { useLanguage } from '../../context/LanguageContext'
import siteConfig from '../../config/siteConfig'

const linkClass = 'inline-block py-1 text-sm text-white/80 transition hover:text-saffron hover:underline'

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
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-3" aria-label={t('brand.name')}>
            <Logo className="h-20 w-20" priority={false} />
          </Link>
          <p className="mt-4 text-sm font-semibold text-white">{t('brand.name')}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{t('brand.intro')}</p>
          <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-saffron">{t('footer.follow')}</p>
          <SocialIcons />
        </div>

        <nav aria-label={t('footer.quick')}>
          <h2 className="mb-3 text-base font-semibold !text-white">{t('footer.quick')}</h2>
          <ul>
            {quick.map(([to, key]) => (
              <li key={to}>
                <Link to={to} className={linkClass}>{t(key)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('footer.involve')}>
          <h2 className="mb-3 text-base font-semibold !text-white">{t('footer.involve')}</h2>
          <ul>
            {involve.map(([to, key]) => (
              <li key={to}>
                <Link to={to} className={linkClass}>{t(key)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-base font-semibold !text-white">{t('footer.contact')}</h2>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
              <span>
                <span className="block font-medium text-white">{t('brand.name')}</span>
                {t('brand.locationShort')}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
              <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-saffron hover:underline">{siteConfig.contact.email}</a>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
              <a href={siteConfig.contact.phoneHref} className="hover:text-saffron hover:underline">{siteConfig.contact.phone}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-white/70 md:flex-row md:text-left">
          <div>
            <p>© {year} {t('brand.name')} · {t('brand.domain')}. {t('footer.rights')}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link to="/privacy-policy" className="hover:text-saffron hover:underline">{t('meta.privacy.title')}</Link>
            <Link to="/terms-and-conditions" className="hover:text-saffron hover:underline">{t('meta.terms.title')}</Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 rounded-md px-1 py-1.5 hover:text-saffron"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" /> {t('common.backToTop')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
