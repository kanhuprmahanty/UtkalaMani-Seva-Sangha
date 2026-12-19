import { Link } from 'react-router-dom'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.notFound.title'), t('meta.notFound.desc'))
  return (
    <section className="section">
      <div className="container-x py-10 text-center">
        <p className="text-6xl font-extrabold text-saffron">404</p>
        <h1 className="mt-3 text-3xl font-bold">{t('notFound.title')}</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">{t('notFound.text')}</p>
        <Link to="/" className="btn-primary mt-6">{t('common.goHome')}</Link>
      </div>
    </section>
  )
}
