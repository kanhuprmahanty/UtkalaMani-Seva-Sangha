import { CheckCircle2, HeartHandshake } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { formatINR } from '../../utils/format'

/** Step 1. Only ACTIVE campaigns can receive donations. */
export default function CampaignSelector({ campaigns, value, onChange }) {
  const { t } = useLanguage()
  const options = [
    { id: 'general', title: t('donate.step1.general.title'), desc: t('donate.step1.general.text') },
    ...campaigns.map((c) => ({
      id: c.id,
      title: t(`campaigns.items.${c.id}.title`),
      desc: `${t('campaigns.percentComplete', { value: c.progress })} · ${formatINR(c.raised)} / ${formatINR(c.target)}`,
    })),
  ]
  return (
    <fieldset>
      <legend className="sr-only">{t('donate.step1.title')}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => {
          const selected = value === o.id
          return (
            <label
              key={o.id}
              className={`relative flex cursor-pointer gap-3 rounded-xl border-2 p-4 transition ${
                selected ? 'border-navy bg-mist' : 'border-slate-200 bg-white hover:border-navy/50'
              }`}
            >
              <input type="radio" name="campaign" value={o.id} checked={selected} onChange={() => onChange(o.id)} className="sr-only" />
              <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${selected ? 'bg-navy text-white' : 'bg-slate-100 text-muted'}`}>
                {o.id === 'general' ? <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" /> : <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy">{o.title}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">{o.desc}</span>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
