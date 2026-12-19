import { useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/** Sets SEO-friendly <title> and meta description for the current page/language. */
export default function useDocumentMeta(title, description, { home = false } = {}) {
  const { t } = useLanguage()
  useEffect(() => {
    const domain = t('brand.domain')
    const full = home ? title : `${title} | ${domain}`
    document.title = full
    if (description) {
      setMeta('meta[name="description"]', 'content', description)
      setMeta('meta[property="og:description"]', 'content', description)
    }
    setMeta('meta[property="og:title"]', 'content', full)
  }, [title, description, home, t])
}
