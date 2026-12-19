import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import FilterChips from '../components/common/FilterChips'
import DemoNotice from '../components/common/DemoNotice'
import SmartImage from '../components/common/SmartImage'
import Reveal from '../components/common/Reveal'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import { EVENTS, EVENT_TYPES } from '../data/events'
import { formatDate } from '../utils/format'

export default function Events() {
  const { t, lang } = useLanguage()
  useDocumentMeta(t('meta.events.title'), t('meta.events.desc'))
  const [type, setType] = useState('all')
  const list = EVENTS.filter((e) => type === 'all' || e.type === type)

  return (
    <>
      <PageHero title={t('events.title')} text={t('events.intro')} crumbs={[{ label: t('nav.stories'), to: '/impact-stories' }, { label: t('nav.events') }]} />
      <section className="section">
        <div className="container-x">
          <DemoNotice className="mx-auto mb-8 max-w-3xl">{t('events.demoNote')}</DemoNotice>
          <FilterChips options={EVENT_TYPES} value={type} onChange={setType} labelFor={(id) => t(`events.types.${id}`)} ariaLabel={t('events.filtersLabel')} />
          {list.length ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((e, i) => (
                <Reveal key={e.id} delay={(i % 3) * 0.07} className="h-full">
                  <article className="card flex h-full flex-col overflow-hidden">
                    <div className="relative">
                      <SmartImage name={e.image} className="aspect-[16/10]" />
                      <span className="badge absolute left-3 top-3 bg-white/95 text-navy shadow">{t(`events.types.${e.type}`)}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-forest-dark">
                        <CalendarDays className="h-4 w-4" aria-hidden="true" />
                        <time dateTime={e.date}>{formatDate(e.date, lang)}</time>
                      </p>
                      <h3 className="mt-2 text-lg font-bold">{t(`events.items.${e.id}.title`)}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{t(`events.items.${e.id}.desc`)}</p>
                      <span className="mt-4 text-xs text-muted">{t('common.sampleContent')}</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-10 text-center text-muted">{t('events.empty')}</p>
          )}
        </div>
      </section>
    </>
  )
}
