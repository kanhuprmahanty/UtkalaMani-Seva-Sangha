import { ExternalLink, Mail, MapPin, Phone, Building2 } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import ContactForm from '../components/forms/ContactForm'
import GetConnected from '../components/common/GetConnected'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import siteConfig from '../config/siteConfig'

export default function Contact() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.contact.title'), t('meta.contact.desc'))
  const rows = [
    { Icon: Building2, label: t('contact.org'), value: t('brand.name') },
    { Icon: MapPin, label: t('contact.address'), value: t('brand.location') },
    { Icon: Mail, label: t('contact.email'), value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
    { Icon: Phone, label: t('contact.phone'), value: siteConfig.contact.phone, href: siteConfig.contact.phoneHref },
  ]
  return (
    <>
      <PageHero title={t('contact.title')} text={t('contact.intro')} crumbs={[{ label: t('nav.contact') }]} />
      <section className="section">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="card p-6">
              <h2 className="text-xl font-bold">{t('contact.detailsTitle')}</h2>
              <ul className="mt-5 space-y-5">
                {rows.map(({ Icon: Ico, label, value, href }) => (
                  <li key={label} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-light text-forest-dark"><Ico className="h-5 w-5" aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
                      {href ? <a href={href} className="break-all font-medium text-navy hover:underline">{value}</a> : <p className="font-medium">{value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* <div className="card mt-6 overflow-hidden">
              <div role="img" aria-label={t('contact.map.title')} className="grid aspect-[16/9] place-items-center bg-mist p-6 text-center" style={{ backgroundImage: 'linear-gradient(#dbe8f3 1px, transparent 1px), linear-gradient(90deg, #dbe8f3 1px, transparent 1px)', backgroundSize: '28px 28px' }}>
                <div>
                  <MapPin className="mx-auto h-10 w-10 text-forest" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold text-navy">{t('contact.map.title')}</p>
                  <p className="mx-auto mt-1 max-w-xs text-xs text-muted">{t('contact.map.text')}</p>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Khallingi%2C%20Ganjam%2C%20Odisha"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-t border-slate-100 px-4 py-3 text-sm font-semibold text-navy hover:bg-mist"
              >
                {t('contact.map.open')} <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div> */}

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <iframe
                title="UtkalaMani Seva Sangha Location"
                src="https://maps.google.com/maps?q=Khallingi%2C%20Ganjam%2C%20Odisha&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              <a
                href="https://www.google.com/maps/search/?api=1&query=Khallingi%2C%20Ganjam%2C%20Odisha"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-t border-slate-100 px-4 py-3 text-sm font-semibold text-navy hover:bg-mist"
              >
                {t('contact.map.open')}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-5 sm:p-8">
              <h2 className="mb-5 text-xl font-bold">{t('contact.form.title')}</h2>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
      <GetConnected />
    </>
  )
}
