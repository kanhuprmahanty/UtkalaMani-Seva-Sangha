import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import DemoNotice from '../components/common/DemoNotice'
import Stepper from '../components/donation/Stepper'
import CampaignSelector from '../components/donation/CampaignSelector'
import AmountSelector from '../components/donation/AmountSelector'
import QRPayment from '../components/donation/QRPayment'
import DonorForm from '../components/donation/DonorForm'
import DonationConfirmation from '../components/donation/DonationConfirmation'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import { useCampaigns } from '../context/CampaignContext'
import siteConfig from '../config/siteConfig'
import { amountBetween } from '../utils/validators'
import { formatINR, makeDemoReference } from '../utils/format'

export default function Donate() {
  const { t } = useLanguage()
  const { campaigns, contribute } = useCampaigns()
  const [params] = useSearchParams()
  useDocumentMeta(t('meta.donate.title'), t('meta.donate.desc'))

  const active = useMemo(() => campaigns.filter((c) => c.status === 'active'), [campaigns])
  const requested = params.get('campaign')

  const [step, setStep] = useState(1)
  const [campaignId, setCampaignId] = useState(() => (campaigns.some((c) => c.id === requested && c.status === 'active') ? requested : 'general'))
  const [preset, setPreset] = useState(500)
  const [custom, setCustom] = useState('')
  const [amountError, setAmountError] = useState('')
  const [result, setResult] = useState(null)

  const { minAmount, maxAmount } = siteConfig.donation
  const amount = preset === 'custom' ? Number(custom) : preset
  const selectedActive = campaignId === 'general' || active.some((c) => c.id === campaignId)
  const campaignTitle = campaignId === 'general' ? t('donate.step1.general.title') : t(`campaigns.items.${campaignId}.title`)

  const goAmount = () => {
    const err = amountBetween(minAmount, maxAmount)(amount)
    setAmountError(err)
    if (!err) setStep(3)
  }

  const submitDetails = (values) => {
    const progressUpdated = campaignId !== 'general'
    if (progressUpdated) contribute(campaignId, amount) // in-memory demo update only
    setResult({ reference: makeDemoReference(), name: values.fullName, amount, campaignTitle, progressUpdated })
    setStep(5)
  }

  const reset = () => {
    setResult(null)
    setStep(1)
    setCustom('')
    setPreset(500)
    setCampaignId('general')
  }

  const Nav = ({ onNext, nextLabel, disabled }) => (
    <div className="mt-8 flex flex-wrap gap-3">
      {step > 1 && <button type="button" className="btn-outline" onClick={() => setStep(step - 1)}>{t('common.back')}</button>}
      <button type="button" className="btn-green" onClick={onNext} disabled={disabled}>{nextLabel || t('common.next')}</button>
    </div>
  )

  return (
    <>
      <PageHero title={t('donate.title')} text={t('donate.intro')} crumbs={[{ label: t('nav.involve') }, { label: t('nav.donate') }]} />
      <section className="section">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1fr_320px]">
          <div className="card p-5 sm:p-8">
            <DemoNotice className="mb-6">{t('donate.demoBanner')}</DemoNotice>
            <Stepper step={step} />
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                {step === 1 && (
                  <>
                    <h2 className="text-xl font-bold sm:text-2xl">{t('donate.step1.title')}</h2>
                    <p className="mb-5 mt-1 text-sm text-muted">{t('donate.step1.text')}</p>
                    <CampaignSelector campaigns={active} value={selectedActive ? campaignId : 'general'} onChange={setCampaignId} />
                    <Nav onNext={() => setStep(2)} />
                  </>
                )}
                {step === 2 && (
                  <>
                    <h2 className="text-xl font-bold sm:text-2xl">{t('donate.step2.title')}</h2>
                    <p className="mb-5 mt-1 text-sm text-muted">{t('donate.step2.text')}</p>
                    <AmountSelector preset={preset} onPreset={(v) => { setPreset(v); setAmountError('') }} custom={custom} onCustom={(v) => { setCustom(v); setAmountError('') }} error={amountError} />
                    {amount > 0 && <p className="mt-5 rounded-lg bg-mist px-4 py-3 text-sm font-medium text-navy">{t('donate.step2.summary', { amount: formatINR(amount), campaign: campaignTitle })}</p>}
                    <Nav onNext={goAmount} />
                  </>
                )}
                {step === 3 && (
                  <>
                    <h2 className="mb-5 text-xl font-bold sm:text-2xl">{t('donate.step3.title')}</h2>
                    <QRPayment amount={amount} />
                    <Nav onNext={() => setStep(4)} nextLabel={t('donate.step3.paid')} />
                  </>
                )}
                {step === 4 && (
                  <>
                    <h2 className="text-xl font-bold sm:text-2xl">{t('donate.step4.title')}</h2>
                    <p className="mb-5 mt-1 text-sm text-muted">{t('donate.step4.text')}</p>
                    <DonorForm amount={amount} campaignTitle={campaignTitle} onSubmit={submitDetails} onBack={() => setStep(3)} />
                  </>
                )}
                {step === 5 && result && <DonationConfirmation result={{ ...result, campaignTitle }} onReset={reset} />}
              </motion.div>
            </AnimatePresence>
          </div>

          <aside className="card p-6">
            <ShieldCheck className="h-8 w-8 text-forest" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold">{t('donate.trust.title')}</h2>
            <ul className="mt-3 space-y-3 text-sm text-muted">
              {t('donate.trust.items').map((i) => (
                <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />{i}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
