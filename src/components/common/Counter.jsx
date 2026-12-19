import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { formatNumber } from '../../utils/format'

/** Animated number counter that starts when scrolled into view. */
export default function Counter({ value, suffix = '+', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduce || value === 0) {
      setDisplay(value)
      return undefined
    }
    const controls = animate(0, value, { duration, ease: 'easeOut', onUpdate: (v) => setDisplay(Math.round(v)) })
    return () => controls.stop()
  }, [inView, value, duration, reduce])

  return (
    <span ref={ref}>
      {formatNumber(display)}
      {value > 0 ? suffix : ''}
    </span>
  )
}
