import { TextField } from '../forms/Fields'
import { useLanguage } from '../../context/LanguageContext'
import siteConfig from '../../config/siteConfig'
import { formatINR } from '../../utils/format'

/** Step 2. Preset amounts plus a custom amount. */
export default function AmountSelector({ preset, onPreset, custom, onCustom, error }) {
  const { t } = useLanguage()
  const { presetAmounts, minAmount, maxAmount } = siteConfig.donation
  return (
    <div>
      <fieldset>
        <legend className="sr-only">{t('donate.step2.title')}</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[...presetAmounts, 'custom'].map((a) => {
            const selected = preset === a
            return (
              <label
                key={a}
                className={`flex min-h-[56px] cursor-pointer items-center justify-center rounded-xl border-2 px-3 text-center text-base font-bold transition ${
                  selected ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy hover:border-navy/50'
                }`}
              >
                <input type="radio" name="amount" value={a} checked={selected} onChange={() => onPreset(a)} className="sr-only" />
                {a === 'custom' ? t('donate.step2.custom') : formatINR(a)}
              </label>
            )
          })}
        </div>
      </fieldset>
      {preset === 'custom' && (
        <div className="mt-4 max-w-xs">
          <TextField
            id="customAmount"
            label={t('donate.step2.customLabel')}
            type="number"
            inputMode="numeric"
            min={minAmount}
            max={maxAmount}
            value={custom}
            onChange={(e) => onCustom(e.target.value)}
            placeholder={t('donate.step2.customPlaceholder')}
            error={error}
            errorVars={{ min: minAmount, max: formatINR(maxAmount).replace('₹', '') }}
            required
          />
        </div>
      )}
      {preset !== 'custom' && error && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{t(`validation.${error}`)}</p>}
    </div>
  )
}
