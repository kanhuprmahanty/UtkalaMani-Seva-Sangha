import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import FilterChips from '../components/common/FilterChips'
import DemoNotice from '../components/common/DemoNotice'
import SmartImage from '../components/common/SmartImage'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLanguage } from '../context/LanguageContext'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery'
import { IMAGES } from '../data/images'

function Lightbox({ items, index, onClose, onIndex }) {
  const { t } = useLanguage()
  const closeRef = useRef(null)
  const item = items[index]

  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, prev, next])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t('gallery.lightbox.label')}
      className="fixed inset-0 z-[70] flex flex-col bg-black/90 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex justify-end">
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t('gallery.lightbox.close')} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={prev} aria-label={t('gallery.lightbox.prev')} className="absolute left-0 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <SmartImage src={IMAGES[item.image]} alt={t(`gallery.captions.${item.id}`)} fit="object-contain" className="mx-12 h-full max-h-[78vh] w-full max-w-4xl !bg-transparent" eager />
        <button type="button" onClick={next} aria-label={t('gallery.lightbox.next')} className="absolute right-0 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-3 text-center text-sm text-white" onClick={(e) => e.stopPropagation()}>
        {t(`gallery.captions.${item.id}`)} <span className="text-white/60">· {index + 1}/{items.length}</span>
      </p>
    </motion.div>
  )
}

export default function Gallery() {
  const { t } = useLanguage()
  useDocumentMeta(t('meta.gallery.title'), t('meta.gallery.desc'))
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const items = GALLERY_ITEMS.filter((i) => filter === 'all' || i.category === filter)
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <PageHero title={t('gallery.title')} text={t('gallery.intro')} crumbs={[{ label: t('nav.stories'), to: '/impact-stories' }, { label: t('nav.gallery') }]} />
      <section className="section">
        <div className="container-x">
          <DemoNotice className="mx-auto mb-8 max-w-3xl">{t('gallery.note')}</DemoNotice>
          <FilterChips options={GALLERY_CATEGORIES} value={filter} onChange={(v) => { setFilter(v); setOpen(null) }} labelFor={(id) => t(`gallery.filters.${id}`)} ariaLabel={t('gallery.filtersLabel')} />
          <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {items.map((item, i) => (
              <motion.figure key={item.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl bg-mist shadow-card">
                <button type="button" onClick={() => setOpen(i)} aria-label={`${t('gallery.open')}: ${t(`gallery.captions.${item.id}`)}`} className="block w-full text-left">
                  <SmartImage name={item.image} alt={t(`gallery.captions.${item.id}`)} className={i % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'} imgClassName="transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"><Expand className="h-4 w-4" aria-hidden="true" /></span>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-sm text-white">{t(`gallery.captions.${item.id}`)}</figcaption>
                </button>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
      <AnimatePresence>{open !== null && items[open] && <Lightbox items={items} index={open} onClose={close} onIndex={setOpen} />}</AnimatePresence>
    </>
  )
}
