import PageHero from '../components/common/PageHero'
import ProgrammesSection from '../components/home/ProgrammesSection'
import HowWeWork from '../components/home/HowWeWork'
import CtaBand from '../components/home/CtaBand'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'

export default function OurWork() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.work.title'), t('meta.work.desc'))
  return (
    <>
      <PageHero title={t('work.title')} text={t('work.intro')} crumbs={[{ label: t('nav.work') }]} />
      <ProgrammesSection withHeading={false} />
      <HowWeWork showButton={false} />
      <CtaBand title={t('work.ctaTitle')} text={t('work.ctaText')} />
    </>
  )
}
