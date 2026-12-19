import { motion } from 'framer-motion'

/** Subtle scroll-reveal wrapper. Reduced-motion is handled globally by <MotionConfig reducedMotion="user">. */
export default function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const Cmp = motion[as] || motion.div
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </Cmp>
  )
}
