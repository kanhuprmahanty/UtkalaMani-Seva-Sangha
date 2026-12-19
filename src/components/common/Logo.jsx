import logoEnglish from '../../assets/logos/logo-english.png'
import logoOdia from '../../assets/logos/logo-odia.png'
import { useLanguage } from '../../context/LanguageContext'

/**
 * Displays the uploaded organisation logo. English logo for English, Odia logo
 * for Odia. The logos are square (1:1); we never stretch or recreate them.
 */
export default function Logo({ className = 'h-12 w-12 sm:h-14 sm:w-14', priority = true }) {
  const { lang, t } = useLanguage()
  return (
    <img
      src={lang === 'or' ? logoOdia : logoEnglish}
      alt={t('brand.logoAlt')}
      width="640"
      height="640"
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      className={`shrink-0 object-contain ${className}`}
    />
  )
}
