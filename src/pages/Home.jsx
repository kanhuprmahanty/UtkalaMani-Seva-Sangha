import Hero from '../components/home/Hero'
import ProgrammesSection from '../components/home/ProgrammesSection'
import AboutIntro from '../components/home/AboutIntro'
import CampaignsPreview from '../components/home/CampaignsPreview'
import ImpactStats from '../components/home/ImpactStats'
import HowWeWork from '../components/home/HowWeWork'
import TrustSection from '../components/home/TrustSection'
import StoriesPreview from '../components/home/StoriesPreview'
import CtaBand from '../components/home/CtaBand'
import GetConnected from '../components/common/GetConnected'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.home.title'), t('meta.home.desc'), { home: true })
  return (
    <>
      <Hero />
      <ProgrammesSection />
      <AboutIntro />
      <CampaignsPreview />
      <ImpactStats />
      <HowWeWork />
      <TrustSection />
      <StoriesPreview />
      <CtaBand />
      <GetConnected />
    </>
  )
}
