import { useMemo } from 'react'
import { TextField, CheckboxField } from '../forms/Fields'
import useForm from '../../hooks/useForm'
import { useLanguage } from '../../context/LanguageContext'
import { checked, email, minLength, mobile, optionalMobile, optionalPan, required, utr } from '../../utils/validators'

/** Step 4. Validated in the browser only. Nothing is stored or sent. */
export default function DonorForm({ amount, campaignTitle, onSubmit, onBack }) {
  const { t } = useLanguage()
  const f = (k) => t(`donate.step4.fields.${k}`)
  const p = (k) => t(`donate.step4.placeholders.${k}`)

  const initial = useMemo(
    () => ({ fullName: '', email: '', mobile: '', whatsapp: '', state: '', district: '', city: '', utr: '', pan: '', consent: false }),
    [],
  )
  const rules = useMemo(
    () => ({
      fullName: [required, minLength(3)],
      email: [required, email],
      mobile: [required, mobile],
      whatsapp: [optionalMobile],
      state: [required],
      district: [required],
      city: [required],
      utr: [required, utr],
      pan: [optionalPan],
      consent: [checked],
    }),
    [],
  )
  const form = useForm(initial, rules)
  const { values, errors, handleChange, handleBlur } = form
  const common = (name) => ({ id: name, value: values[name], onChange: handleChange, onBlur: handleBlur, error: errors[name], label: f(name), placeholder: p(name) })

  const submit = (e) => {
    e.preventDefault()
    const result = form.validate()
    if (Object.keys(result).length === 0) onSubmit(values)
    else document.getElementById(Object.keys(result)[0])?.focus()
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField {...common('fullName')} required autoComplete="name" />
        <TextField {...common('email')} type="email" required autoComplete="email" />
        <TextField {...common('mobile')} type="tel" inputMode="numeric" required autoComplete="tel" maxLength={14} />
        <TextField {...common('whatsapp')} type="tel" inputMode="numeric" optional maxLength={14} />
        <TextField {...common('state')} required autoComplete="address-level1" />
        <TextField {...common('district')} required />
        <TextField {...common('city')} required autoComplete="address-level2" />
        <TextField id="amount" label={f('amount')} value={String(amount)} readOnly />
        <div className="sm:col-span-2">
          <TextField id="campaign" label={f('campaign')} value={campaignTitle} readOnly />
        </div>
        <TextField {...common('utr')} required autoComplete="off" maxLength={22} />
        <TextField
          {...common('pan')}
          optional
          maxLength={10}
          hint={t('donate.step4.panNote')}
          onChange={(e) => form.setValue('pan', e.target.value.toUpperCase())}
        />
      </div>

      <CheckboxField id="consent" label={t('donate.step4.consent')} checked={values.consent} onChange={handleChange} error={errors.consent} />
      <p className="text-xs text-muted">{t('donate.step4.privacy')}</p>
      {hasErrors && <p role="alert" className="text-sm font-medium text-red-600">{t('validation.fix')}</p>}

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={onBack} className="btn-outline">{t('common.back')}</button>
        <button type="submit" className="btn-green">{t('donate.step4.submit')}</button>
      </div>
    </form>
  )
}
