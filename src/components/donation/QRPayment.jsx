import { useState } from 'react'
import { AlertTriangle, Check, Copy, QrCode } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import siteConfig, { isPlaceholder } from '../../config/siteConfig'
import { formatINR } from '../../utils/format'

/**
 * Step 3. QR + UPI details. Everything here is a LABELLED PLACEHOLDER until
 * verified details are added in config/siteConfig.js (see README).
 */
export default function QRPayment({ amount }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const { upiId, payeeName, qrImage } = siteConfig.payment
  const placeholder = isPlaceholder(upiId) || !qrImage

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(upiId)
    } catch {
      const el = document.createElement('textarea')
      el.value = upiId
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="grid gap-6 md:grid-cols-[260px_1fr] md:items-start">
      <div>
        <div className="mx-auto w-full max-w-[260px] rounded-2xl border-2 border-dashed border-navy/40 bg-white p-4 text-center">
          {qrImage ? (
            <img src={qrImage} alt={t('donate.step3.qrAlt')} className="mx-auto aspect-square w-full object-contain" />
          ) : (
            <div role="img" aria-label={t('donate.step3.qrAlt')} className="grid aspect-square w-full place-items-center rounded-xl bg-mist p-4">
              <div>
                <QrCode className="mx-auto h-24 w-24 text-navy/40" aria-hidden="true" />
                <p className="mt-3 text-xs font-medium leading-snug text-muted">{t('donate.step3.qrPlaceholder')}</p>
              </div>
            </div>
          )}
        </div>
        <p className="mt-3 text-center text-sm font-semibold text-navy">
          {t('donate.step3.amountReminder')}: {formatINR(amount)}
        </p>
      </div>

      <div className="space-y-5">
        <ol className="space-y-2.5">
          {t('donate.step3.instructions').map((text, i) => (
            <li key={text} className="flex gap-3 text-sm">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-xs font-bold text-white">{i + 1}</span>
              <span className="pt-0.5">{text}</span>
            </li>
          ))}
        </ol>

        <dl className="rounded-xl bg-mist p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white pb-2">
            <dt className="text-muted">{t('donate.step3.payeeLabel')}</dt>
            <dd className="break-all font-semibold">{payeeName}</dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <dt className="text-muted">{t('donate.step3.upiLabel')}</dt>
            <dd className="break-all font-mono text-[13px] font-semibold">{upiId}</dd>
          </div>
          <button type="button" onClick={copy} className="btn-outline btn-sm mt-3 w-full sm:w-auto" aria-live="polite">
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? t('donate.step3.copiedUpi') : t('donate.step3.copyUpi')}
          </button>
        </dl>

        {placeholder && (
          <p role="alert" className="flex gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {t('donate.step3.placeholderWarning')}
          </p>
        )}
      </div>
    </div>
  )
}
