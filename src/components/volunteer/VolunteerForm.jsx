import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { CheckboxField, SelectField, TextAreaField, TextField } from '../forms/Fields'
import DemoNotice from '../common/DemoNotice'
import useForm from '../../hooks/useForm'
import { useLanguage } from '../../context/LanguageContext'
import siteConfig from '../../config/siteConfig'
import { ageBetween, checked, email, minLength, mobile, nonEmptyArray, optionalMobile, required } from '../../utils/validators'

const AREAS = ['education', 'food', 'women', 'healthcare', 'elderly', 'awareness', 'digital', 'events']
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
const GENDERS = ['male', 'female', 'other', 'none']

export default function VolunteerForm() {
  const { t } = useLanguage()
  const { minAge, maxAge } = siteConfig.volunteer
  const [done, setDone] = useState(false)
  const f = (k) => t(`volunteer.form.fields.${k}`)
  const p = (k) => t(`volunteer.form.placeholders.${k}`)

  const initial = useMemo(
    () => ({ fullName: '', age: '', gender: '', email: '', mobile: '', whatsapp: '', district: '', city: '', education: '', occupation: '', area: '', days: [], reason: '', consent: false }),
    [],
  )
  const rules = useMemo(
    () => ({
      fullName: [required, minLength(3)],
      age: [required, ageBetween(minAge, maxAge)],
      email: [required, email],
      mobile: [required, mobile],
      whatsapp: [optionalMobile],
      district: [required],
      city: [required],
      education: [required],
      occupation: [required],
      area: [required],
      days: [nonEmptyArray],
      reason: [required, minLength(15)],
      consent: [checked],
    }),
    [minAge, maxAge],
  )
  const form = useForm(initial, rules)
  const { values, errors, handleChange, handleBlur } = form
  const common = (name) => ({ id: name, value: values[name], onChange: handleChange, onBlur: handleBlur, error: errors[name], label: f(name), placeholder: p(name) })

  const toggleDay = (d) => form.setValue('days', values.days.includes(d) ? values.days.filter((x) => x !== d) : [...values.days, d])

  const submit = (e) => {
    e.preventDefault()
    const result = form.validate()
    if (Object.keys(result).length === 0) setDone(true)
    else document.getElementById(Object.keys(result)[0])?.focus()
  }

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-light text-forest">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-2xl font-bold">{t('volunteer.form.success')}</h3>
        <p className="mx-auto mt-2 max-w-md text-muted">{t('volunteer.form.successText')}</p>
        <button
          type="button"
          className="btn-outline mt-6"
          onClick={() => {
            form.reset()
            setDone(false)
          }}
        >
          {t('volunteer.form.another')}
        </button>
      </motion.div>
    )
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <DemoNotice>{t('common.demoNotice')}</DemoNotice>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField {...common('fullName')} required autoComplete="name" />
        <TextField {...common('age')} type="number" inputMode="numeric" required min={minAge} max={maxAge} hint={t('volunteer.form.ageNote', { min: minAge, max: maxAge })} errorVars={{}} />
        <SelectField {...common('gender')} optional options={GENDERS.map((g) => ({ value: g, label: t(`volunteer.form.gender.${g}`) }))} />
        <TextField {...common('email')} type="email" required autoComplete="email" />
        <TextField {...common('mobile')} type="tel" inputMode="numeric" required autoComplete="tel" maxLength={14} />
        <TextField {...common('whatsapp')} type="tel" inputMode="numeric" optional maxLength={14} />
        <TextField {...common('district')} required />
        <TextField {...common('city')} required />
        <TextField {...common('education')} required />
        <TextField {...common('occupation')} required />
        <div className="sm:col-span-2">
          <SelectField {...common('area')} required options={AREAS.map((a) => ({ value: a, label: t(`volunteer.opportunities.items.${a}.title`) }))} />
        </div>
      </div>

      <fieldset>
        <legend className="label">
          {f('days')} <span className="text-red-600" aria-hidden="true">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((d) => {
            const on = values.days.includes(d)
            return (
              <label key={d} className={`flex min-h-[44px] min-w-[56px] cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition ${on ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white hover:border-navy'}`}>
                <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleDay(d)} />
                {t(`volunteer.form.days.${d}`)}
              </label>
            )
          })}
        </div>
        {errors.days && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{t(`validation.${errors.days}`)}</p>}
      </fieldset>

      <TextAreaField {...common('reason')} required />
      <CheckboxField id="consent" label={t('volunteer.form.consent')} checked={values.consent} onChange={handleChange} error={errors.consent} />
      {hasErrors && <p role="alert" className="text-sm font-medium text-red-600">{t('validation.fix')}</p>}
      <button type="submit" className="btn-green">{t('volunteer.form.submit')}</button>
    </form>
  )
}
