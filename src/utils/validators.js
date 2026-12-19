/**
 * Validators return an error KEY (a translation key under `validation.*`)
 * or an empty string when valid, so messages follow the selected language.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MOBILE_IN = /^[6-9]\d{9}$/
const PAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/
const UTR = /^[A-Za-z0-9]{12,22}$/

const digits = (v) => String(v || '').replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '')

export const required = (v) => (String(v ?? '').trim() ? '' : 'required')
export const email = (v) => (EMAIL.test(String(v || '').trim()) ? '' : 'email')
export const mobile = (v) => (MOBILE_IN.test(digits(v)) ? '' : 'mobile')
export const optionalMobile = (v) => (String(v || '').trim() === '' ? '' : mobile(v))
export const minLength = (n) => (v) => (String(v || '').trim().length >= n ? '' : 'minLength')
export const utr = (v) => (UTR.test(String(v || '').trim()) ? '' : 'utr')
export const optionalPan = (v) => (String(v || '').trim() === '' || PAN.test(String(v).trim().toUpperCase()) ? '' : 'pan')
export const amountBetween = (min, max) => (v) => {
  const n = Number(v)
  if (!n || n <= 0) return 'amount'
  return n >= min && n <= max ? '' : 'amountRange'
}
export const ageBetween = (min, max) => (v) => {
  const n = Number(v)
  return Number.isInteger(n) && n >= min && n <= max ? '' : 'age'
}
export const checked = (v) => (v ? '' : 'consent')
export const nonEmptyArray = (v) => (Array.isArray(v) && v.length ? '' : 'days')

/** Run a rule map { field: [fn, fn] } → { field: errorKey } (first failing rule wins). */
export const validateAll = (values, rules) => {
  const errors = {}
  Object.entries(rules).forEach(([field, fns]) => {
    for (const fn of fns) {
      const key = fn(values[field], values)
      if (key) {
        errors[field] = key
        break
      }
    }
  })
  return errors
}
