const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

/** ₹1,00,000 style (Indian digit grouping). */
export const formatINR = (value) => `₹${inr.format(Math.max(0, Number(value) || 0))}`

export const formatNumber = (value) => inr.format(Number(value) || 0)

/** Localised date; Latin digits are kept for both languages for readability. */
export const formatDate = (iso, lang = 'en') => {
  try {
    const locale = lang === 'or' ? 'or-IN-u-nu-latn' : 'en-IN'
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso))
  } catch {
    return iso
  }
}

/** Short random reference for the frontend demonstration only. */
export const makeDemoReference = (prefix = 'DEMO') => {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase()
  const stamp = Date.now().toString(36).slice(-4).toUpperCase()
  return `${prefix}-${stamp}${rand}`
}
