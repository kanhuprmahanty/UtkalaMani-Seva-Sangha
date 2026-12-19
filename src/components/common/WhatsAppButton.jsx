import { WhatsAppIcon } from './BrandIcons'
import { useLanguage } from '../../context/LanguageContext'
import { whatsappLink } from '../../config/siteConfig'

/** Floating WhatsApp button (bottom-right). Number is set in config/siteConfig.js. */
export default function WhatsAppButton() {
  const { t } = useLanguage()
  return (
    <a
      href={whatsappLink(t('whatsapp.message'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp.label')}
      title={t('whatsapp.label')}
      className="fixed bottom-4 right-4 z-40 grid h-[56px] w-[56px] place-items-center rounded-full bg-[#25D366] text-white shadow-lift ring-4 ring-[#25D366]/25 transition hover:scale-105 hover:bg-[#1EBE5A]"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  )
}
