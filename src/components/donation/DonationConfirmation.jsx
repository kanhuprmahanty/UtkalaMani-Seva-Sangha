import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { WhatsAppIcon } from '../common/BrandIcons'
import DemoNotice from '../common/DemoNotice'
import { useLanguage } from '../../context/LanguageContext'
import { whatsappLink } from '../../config/siteConfig'
import { formatINR } from '../../utils/format'

/** Step 5. Demo confirmation only: no payment verification, no receipt. */
export default function DonationConfirmation({ result, onReset }) {
  const { t } = useLanguage()
  const msg = `${t('whatsapp.message')}\n${t('donate.step5.reference')}: ${result.reference}`
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-light text-forest">
        <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{t('donate.step5.title')}</h2>
      <p className="mt-2 text-muted">{t('donate.step5.text')}</p>

      <div className="mx-auto mt-6 max-w-md rounded-xl bg-mist p-5 text-left text-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-forest-dark">{t('donate.step5.summaryTitle')}</p>
        <dl className="space-y-2">
          <div className="flex justify-between gap-4"><dt className="text-muted">{t('donate.step5.reference')}</dt><dd className="font-mono font-semibold">{result.reference}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">{t('donate.step4.fields.fullName')}</dt><dd className="text-right font-semibold">{result.name}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">{t('donate.step4.fields.amount')}</dt><dd className="font-semibold">{formatINR(result.amount)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">{t('donate.step4.fields.campaign')}</dt><dd className="text-right font-semibold">{result.campaignTitle}</dd></div>
        </dl>
      </div>

      <DemoNotice className="mx-auto mt-5 max-w-md text-left">{t('donate.step5.notVerified')}</DemoNotice>
      {result.progressUpdated && <p className="mx-auto mt-3 max-w-md text-xs text-muted">{t('donate.step5.campaignUpdated')}</p>}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:bg-[#1EBE5A]">
          <WhatsAppIcon className="h-5 w-5" /> {t('donate.step5.whatsapp')}
        </a>
        <button type="button" onClick={onReset} className="btn-outline">{t('donate.step5.another')}</button>
      </div>
    </motion.div>
  )
}
