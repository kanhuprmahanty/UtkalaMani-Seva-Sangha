import { motion, useReducedMotion } from 'framer-motion'

/** Animated progress bar; width is calculated from `value` (0–100). */
export default function ProgressBar({ value, label, completed = false }) {
  const reduce = useReducedMotion()
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
    >
      <motion.div
        className={`h-full rounded-full ${completed ? 'bg-saffron' : 'bg-forest'}`}
        initial={{ width: reduce ? `${value}%` : 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 1.1, ease: 'easeOut' }}
      />
    </div>
  )
}
