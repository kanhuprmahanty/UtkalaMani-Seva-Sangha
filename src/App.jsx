import { Component, Suspense, lazy, useCallback, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Loader from './components/common/Loader'
import Chatbot from './components/common/Chatbot'
import WhatsAppButton from './components/common/WhatsAppButton'
import ScrollToTop, { RouteScroll } from './components/common/ScrollToTop'
import { useLanguage } from './context/LanguageContext'

// Home is loaded eagerly; every other route is code-split.
import Home from './pages/Home'
const About = lazy(() => import('./pages/About'))
const MissionVision = lazy(() => import('./pages/MissionVision'))
const OurWork = lazy(() => import('./pages/OurWork'))
const Education = lazy(() => import('./pages/Education'))
const FoodNutrition = lazy(() => import('./pages/FoodNutrition'))
const WomenEmpowerment = lazy(() => import('./pages/WomenEmpowerment'))
const ChildWelfare = lazy(() => import('./pages/ChildWelfare'))
const ElderlyCare = lazy(() => import('./pages/ElderlyCare'))
const Healthcare = lazy(() => import('./pages/Healthcare'))
const Campaigns = lazy(() => import('./pages/Campaigns'))
const CampaignDetails = lazy(() => import('./pages/CampaignDetails'))
const Donate = lazy(() => import('./pages/Donate'))
const Volunteer = lazy(() => import('./pages/Volunteer'))
const ImpactStories = lazy(() => import('./pages/ImpactStories'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Events = lazy(() => import('./pages/Events'))
const Contact = lazy(() => import('./pages/Contact'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const TermsConditions = lazy(() => import('./pages/TermsConditions'))
const NotFound = lazy(() => import('./pages/NotFound'))

const LOADER_KEY = 'umss-intro-seen'

function PageFallback() {
  const { t } = useLanguage()
  return (
    <div className="grid min-h-[50vh] place-items-center" role="status" aria-label={t('common.loading')}>
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-mist border-t-forest" />
    </div>
  )
}

class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) {
      return <ErrorView />
    }
    return this.props.children
  }
}

function ErrorView() {
  const { t } = useLanguage()
  return (
    <div className="container-x py-24 text-center">
      <p className="text-lg text-ink">{t('common.error')}</p>
      <button type="button" className="btn-primary mt-5" onClick={() => window.location.reload()}>{t('common.tryAgain')}</button>
    </div>
  )
}

export default function App() {
  const { t } = useLanguage()
  const location = useLocation()
  const [showLoader, setShowLoader] = useState(() => {
    try {
      return !sessionStorage.getItem(LOADER_KEY)
    } catch {
      return true
    }
  })

  const finishLoader = useCallback(() => {
    try {
      sessionStorage.setItem(LOADER_KEY, '1')
    } catch {
      /* ignore */
    }
    setShowLoader(false)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{showLoader && <Loader key="loader" onDone={finishLoader} />}</AnimatePresence>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        {t('nav.skip')}
      </a>
      <RouteScroll />
      <Navbar />
      <ErrorBoundary key={location.pathname}>
        <motion.main id="main" key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="min-h-[60vh]">
          <Suspense fallback={<PageFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/mission-vision" element={<MissionVision />} />
              <Route path="/our-work" element={<OurWork />} />
              <Route path="/our-work/education-support" element={<Education />} />
              <Route path="/our-work/food-nutrition" element={<FoodNutrition />} />
              <Route path="/our-work/women-empowerment" element={<WomenEmpowerment />} />
              <Route path="/our-work/child-welfare" element={<ChildWelfare />} />
              <Route path="/our-work/elderly-care" element={<ElderlyCare />} />
              <Route path="/our-work/healthcare-support" element={<Healthcare />} />
              <Route path="/campaigns" element={<Campaigns />} />
              <Route path="/campaigns/:id" element={<CampaignDetails />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/volunteer" element={<Volunteer />} />
              <Route path="/impact-stories" element={<ImpactStories />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/news-events" element={<Events />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsConditions />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.main>
      </ErrorBoundary>
      <Footer />
      <Chatbot />
      <WhatsAppButton />
      <ScrollToTop />
    </MotionConfig>
  )
}
