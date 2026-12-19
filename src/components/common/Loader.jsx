import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Logo from './Logo'
import { useLanguage } from '../../context/LanguageContext'

/**
 * Entry loading screen: logo fade/scale-in, domain text, thin loading bar.
 * Shown once per browser session (see App.jsx), never on route changes.
 * The page renders underneath immediately, so this does not delay rendering.
 */
export default function Loader({ onDone }) {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const duration = reduce ? 500 : 1500

  useEffect(() => {
    const id = setTimeout(onDone, duration)
    return () => clearTimeout(id)
  }, [onDone, duration])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="status"
      aria-live="polite"
      aria-label={t('common.loading')}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <Logo className="h-36 w-36 sm:h-44 sm:w-44" />
      </motion.div>
      <motion.p
        className="mt-5 text-center text-base font-semibold tracking-wide text-navy sm:text-lg"
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        utkalamanisevasangha.org
      </motion.p>
      <div className="mt-6 h-[3px] w-44 overflow-hidden rounded-full bg-mist" aria-hidden="true">
        <div className="umss-bar h-full w-1/3 rounded-full bg-forest" />
      </div>
    </motion.div>
  )
}
