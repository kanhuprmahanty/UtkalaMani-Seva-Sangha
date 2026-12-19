import { useLanguage } from '../../context/LanguageContext'
import { LANGUAGES } from '../../translations'

/** EN | ଓଡ଼ିଆ segmented switch. Changes language instantly, no reload. */
export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLanguage()
  return (
    <div
      role="group"
      aria-label={t('lang.switchTo')}
      className={`inline-flex items-center rounded-full border border-slate-200 bg-mist p-0.5 text-sm ${className}`}
    >
      {LANGUAGES.map((l) => {
        const active = lang === l.code
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={active}
            onClick={() => setLang(l.code)}
            className={`min-h-[34px] rounded-full px-3 font-semibold transition ${
              active ? 'bg-navy text-white shadow-sm' : 'text-navy hover:bg-white'
            }`}
          >
            {l.short}
          </button>
        )
      })}
    </div>
  )
}
