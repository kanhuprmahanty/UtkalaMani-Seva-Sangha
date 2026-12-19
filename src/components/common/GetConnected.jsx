import { Facebook, Instagram, Youtube } from 'lucide-react'
import { WhatsAppIcon, XIcon } from './BrandIcons'
import { useLanguage } from '../../context/LanguageContext'
import siteConfig, { whatsappLink } from '../../config/siteConfig'

export const useSocialLinks = () => {
  const { t } = useLanguage()
  return [
    { id: 'instagram', label: t('social.instagram'), href: siteConfig.social.instagram, Icon: Instagram, hover: 'hover:bg-[#C13584]' },
    { id: 'facebook', label: t('social.facebook'), href: siteConfig.social.facebook, Icon: Facebook, hover: 'hover:bg-[#1877F2]' },
    { id: 'x', label: t('social.x'), href: siteConfig.social.x, Icon: XIcon, hover: 'hover:bg-black' },
    { id: 'youtube', label: t('social.youtube'), href: siteConfig.social.youtube, Icon: Youtube, hover: 'hover:bg-[#FF0000]' },
    { id: 'whatsapp', label: t('social.whatsapp'), href: whatsappLink(t('whatsapp.message')), Icon: WhatsAppIcon, hover: 'hover:bg-[#25D366]' },
  ]
}

/** Row of round social icons (used in footer and Get Connected section). */
export function SocialIcons({ tone = 'light', className = '' }) {
  const links = useSocialLinks()
  const base = tone === 'light' ? 'bg-white/10 text-white' : 'bg-navy text-white'
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {links.map(({ id, label, href, Icon, hover }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={`grid h-11 w-11 place-items-center rounded-full transition duration-200 hover:-translate-y-0.5 ${base} ${hover}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** "Get Connected" section. */
export default function GetConnected() {
  const { t } = useLanguage()
  return (
    <section className="section bg-mist" aria-labelledby="get-connected">
      <div className="container-x text-center">
        <h2 id="get-connected" className="text-2xl font-bold sm:text-3xl">{t('social.title')}</h2>
        <span className="heading-line" />
        <p className="mx-auto mt-4 max-w-xl text-muted">{t('social.text')}</p>
        <SocialIcons tone="dark" className="mt-6 justify-center" />
        <p className="mt-5 text-xs text-muted">{t('social.placeholderNote')}</p>
      </div>
    </section>
  )
}
