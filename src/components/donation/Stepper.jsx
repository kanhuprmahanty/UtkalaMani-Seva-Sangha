import { Check } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function Stepper({ step }) {
  const { t } = useLanguage()
  const labels = t('donate.steps')
  return (
    <ol className="mb-8 flex items-center justify-between gap-1" aria-label="Progress">
      {labels.map((label, i) => {
        const n = i + 1
        const done = step > n
        const current = step === n
        return (
          <li key={label} className="flex flex-1 flex-col items-center text-center" aria-current={current ? 'step' : undefined}>
            <span
              className={`grid h-9 w-9 place-items-center rounded-full border-2 text-sm font-bold transition ${
                done ? 'border-forest bg-forest text-white' : current ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-muted'
              }`}
            >
              {done ? <Check className="h-4 w-4" aria-hidden="true" /> : n}
            </span>
            <span className={`mt-1.5 hidden text-xs font-medium sm:block ${current ? 'text-navy' : 'text-muted'}`}>{label}</span>
          </li>
        )
      })}
    </ol>
  )
}
