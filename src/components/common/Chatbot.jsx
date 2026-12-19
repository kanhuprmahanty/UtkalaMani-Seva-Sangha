import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Minus, Send, X, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const FAQ_IDS = ['about', 'programmes', 'donate', 'volunteer', 'student', 'contact', 'where']

/** Where each answer should send the visitor. */
const FAQ_LINKS = {
  about: ['/about', 'nav.aboutUs'],
  programmes: ['/our-work', 'nav.work'],
  donate: ['/donate', 'nav.donate'],
  volunteer: ['/volunteer', 'nav.volunteer'],
  student: ['/campaigns/student-education', 'common.viewDetails'],
  contact: ['/contact', 'nav.contact'],
  where: ['/contact', 'nav.contact'],
}

/**
 * Local FAQ chatbot (no external AI). Messages store ids, not text,
 * so the whole conversation re-translates when the language changes.
 */
export default function Chatbot() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([{ id: 0, role: 'bot', kind: 'welcome' }])
  const listRef = useRef(null)
  const idRef = useRef(1)
  const nextId = () => idRef.current++

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, open, minimized])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const ask = (faqId) =>
    setMessages((m) => [...m, { id: nextId(), role: 'user', faqId }, { id: nextId(), role: 'bot', kind: 'answer', faqId }])

  const findMatch = (text) => {
    const q = text.toLowerCase()
    return FAQ_IDS.find((id) =>
      String(t(`chatbot.faq.${id}.keywords`))
        .split(',')
        .map((k) => k.trim().toLowerCase())
        .filter(Boolean)
        .some((k) => q.includes(k)),
    )
  }

  const submit = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    const match = findMatch(text)
    setInput('')
    setMessages((m) => [
      ...m,
      { id: nextId(), role: 'user', text },
      match ? { id: nextId(), role: 'bot', kind: 'answer', faqId: match } : { id: nextId(), role: 'bot', kind: 'fallback' },
    ])
  }

  const render = (msg) => {
    if (msg.role === 'user') return msg.faqId ? t(`chatbot.faq.${msg.faqId}.q`) : msg.text
    if (msg.kind === 'welcome') return t('chatbot.welcome')
    if (msg.kind === 'fallback') return t('chatbot.fallback')
    return t(`chatbot.faq.${msg.faqId}.a`)
  }

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={() => {
              setOpen(true)
              setMinimized(false)
            }}
            aria-label={t('chatbot.open')}
            title={t('chatbot.open')}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileTap={{ scale: 0.92 }}
            className="fixed bottom-24 right-4 z-50 grid h-[56px] w-[56px] place-items-center rounded-full bg-navy text-white shadow-lift ring-4 ring-navy/20 transition hover:bg-navy-dark"
          >
            <MessageCircle className="h-7 w-7" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={t('chatbot.title')}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-3 left-3 z-[55] flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift sm:left-auto sm:w-[370px]"
          >
            <header className="flex items-center gap-3 bg-navy px-4 py-3 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{t('chatbot.title')}</p>
                <p className="truncate text-xs text-white/75">{t('chatbot.subtitle')}</p>
              </div>
              <button type="button" onClick={() => setMinimized((v) => !v)} aria-label={t('chatbot.minimize')} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/15">
                <Minus className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label={t('chatbot.close')} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/15">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            {!minimized && (
              <>
                <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-mist px-3 py-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${msg.role === 'user' ? 'rounded-br-sm bg-navy text-white' : 'rounded-bl-sm bg-white text-ink shadow-sm'
                          }`}
                      >
                        {render(msg)}
                        {msg.kind === 'answer' && FAQ_LINKS[msg.faqId] && (
                          <Link to={FAQ_LINKS[msg.faqId][0]} onClick={() => setOpen(false)} className="mt-2 block text-xs font-semibold text-forest-dark underline">
                            {t(FAQ_LINKS[msg.faqId][1])} →
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 bg-white px-3 pb-3 pt-2">
                  <p className="mb-1.5 text-xs font-semibold text-muted">{t('chatbot.suggested')}</p>
                  <div className="mb-3 flex max-h-24 flex-wrap gap-1.5 overflow-y-auto">
                    {FAQ_IDS.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => ask(id)}
                        className="rounded-full border border-navy/25 bg-white px-3 py-1.5 text-left text-xs text-navy transition hover:bg-navy hover:text-white"
                      >
                        {t(`chatbot.faq.${id}.q`)}
                      </button>
                    ))}
                  </div>
                  <form onSubmit={submit} className="flex gap-2">
                    <label htmlFor="chat-input" className="sr-only">{t('chatbot.placeholder')}</label>
                    <input
                      id="chat-input"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={t('chatbot.placeholder')}
                      className="input !min-h-[42px] flex-1"
                      autoComplete="off"
                    />
                    <button type="submit" aria-label={t('chatbot.send')} className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-lg bg-forest text-white hover:bg-forest-dark">
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </>
  )
}
