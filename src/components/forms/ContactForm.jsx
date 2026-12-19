import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { TextAreaField, TextField } from './Fields'
import DemoNotice from '../common/DemoNotice'
import useForm from '../../hooks/useForm'
import { useLanguage } from '../../context/LanguageContext'
import { email, minLength, optionalMobile, required } from '../../utils/validators'

export default function ContactForm() {
  const { t } = useLanguage()
  const [done, setDone] = useState(false)
  const initial = useMemo(() => ({ name: '', email: '', phone: '', subject: '', message: '' }), [])
  const rules = useMemo(
    () => ({ name: [required, minLength(2)], email: [required, email], phone: [optionalMobile], subject: [required, minLength(3)], message: [required, minLength(10)] }),
    [],
  )
  const form = useForm(initial, rules)
  const { values, errors, handleChange, handleBlur } = form
  const common = (name) => ({ id: `contact-${name}`, name, value: values[name], onChange: handleChange, onBlur: handleBlur, error: errors[name], label: t(`contact.form.${name}`), placeholder: t(`contact.form.placeholders.${name}`) })

  const submit = (e) => {
    e.preventDefault()
    const result = form.validate()
    if (Object.keys(result).length === 0) setDone(true)
    else document.getElementById(`contact-${Object.keys(result)[0]}`)?.focus()
  }

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest-light text-forest">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-bold">{t('contact.form.success')}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{t('contact.form.successText')}</p>
        <button type="button" className="btn-outline mt-5" onClick={() => { form.reset(); setDone(false) }}>
          {t('contact.form.another')}
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <DemoNotice>{t('common.demoNotice')}</DemoNotice>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField {...common('name')} required autoComplete="name" />
        <TextField {...common('email')} type="email" required autoComplete="email" />
        <TextField {...common('phone')} type="tel" inputMode="numeric" optional autoComplete="tel" maxLength={14} />
        <TextField {...common('subject')} required />
      </div>
      <TextAreaField {...common('message')} required rows={5} />
      <button type="submit" className="btn-primary">{t('contact.form.submit')}</button>
    </form>
  )
}
