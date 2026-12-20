import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '../../context/LanguageContext'
import { PROGRAMMES } from '../../data/programmes'

/** Navigation structure. `label` values are translation keys. */
const NAV_ITEMS = [
  { id: 'home', label: 'nav.home', to: '/', end: true },
  {
    id: 'about',
    label: 'nav.about',
    children: [
      { to: '/about', label: 'nav.aboutUs' },
      { to: '/mission-vision', label: 'nav.missionVision' },
    ],
  },
  {
    id: 'work',
    label: 'nav.work',
    children: [
      { to: '/our-work', label: 'nav.ourWork', end: true },
      ...PROGRAMMES.map((p) => ({ to: p.path, label: `programmes.${p.id}.title` })),
    ],
  },
  { id: 'campaigns', label: 'nav.campaigns', to: '/campaigns', prefix: true },
  {
    id: 'stories',
    label: 'nav.stories',
    children: [
      { to: '/impact-stories', label: 'nav.stories' },
      { to: '/gallery', label: 'nav.gallery' },
      { to: '/news-events', label: 'nav.events' },
    ],
  },
  {
    id: 'involve',
    label: 'nav.involve',
    children: [
      { to: '/donate', label: 'nav.donate' },
      { to: '/volunteer', label: 'nav.volunteer' },
    ],
  },
  { id: 'contact', label: 'nav.contact', to: '/contact' },
]

const isPathActive = (pathname, item) => {
  if (item.to) {
    if (item.end) return pathname === item.to
    return pathname === item.to || pathname.startsWith(`${item.to}/`)
  }
  return item.children?.some((c) => pathname === c.to || (!c.end && pathname.startsWith(`${c.to}/`)))
}

function DesktopItem({ item, open, onOpen, onClose, pathname, t }) {
  const active = isPathActive(pathname, item)
  const base = 'relative inline-flex min-h-[44px] items-center gap-1 rounded-md px-2.5 py-2 text-[15px] font-medium transition-colors 2xl:px-3.5'
  const state = active ? 'text-navy' : 'text-ink hover:text-navy'
  const underline = (
    <span
      className={`pointer-events-none absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-forest transition-transform duration-200 origin-left ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
    />
  )

  if (!item.children) {
    return (
      <li className="group">
        <NavLink to={item.to} end={item.end} className={`${base} ${state}`}>
          {t(item.label)}
          {underline}
        </NavLink>
      </li>
    )
  }

  return (
    <li className="group relative" onMouseEnter={() => onOpen(item.id)} onMouseLeave={onClose}>
      <button
        type="button"
        className={`${base} ${state}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => (open ? onClose() : onOpen(item.id))}
      >
        {t(item.label)}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        {underline}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 top-full z-50 w-64 rounded-xl border border-slate-100 bg-white p-2 shadow-lift"
          >
            {item.children.map((c) => (
              <li key={c.to}>
                <NavLink
                  to={c.to}
                  end={c.end ?? true}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-mist text-navy' : 'text-ink hover:bg-mist hover:text-navy'
                    }`
                  }
                >
                  {t(c.label)}
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  )
}


function MobileDrawer({ open, onClose, pathname, t }) {
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Background overlay */}
          <motion.div
            key="mobile-overlay"
            className="fixed inset-0 z-[90] bg-navy-dark/60 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Mobile navigation drawer */}
          <motion.aside
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.primary')}
            className="fixed inset-y-0 right-0 z-[100] flex h-[100dvh] w-[88%] max-w-sm flex-col overflow-hidden bg-white shadow-2xl xl:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
          >

            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
              <Logo className="h-12 w-12" />

              <button
                type="button"
                onClick={onClose}
                aria-label={t('nav.close')}
                className="grid h-11 w-11 place-items-center rounded-lg text-navy hover:bg-mist"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label={t('nav.primary')}
              className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4"
            >
              <ul className="space-y-1">

                {NAV_ITEMS.map((item) => {
                  const active = isPathActive(pathname, item)

                  if (!item.children) {
                    return (
                      <li key={item.id}>
                        <NavLink
                          to={item.to}
                          end={item.end}
                          onClick={onClose}
                          className={`flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${active
                              ? 'bg-mist text-navy'
                              : 'text-ink hover:bg-mist hover:text-navy'
                            }`}
                        >
                          {t(item.label)}
                        </NavLink>
                      </li>
                    )
                  }

                  const isOpen = expanded === item.id

                  return (
                    <li key={item.id} className="w-full">

                      {/* Expandable menu */}
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpanded(isOpen ? null : item.id)
                        }
                        className={`flex min-h-[48px] w-full items-center justify-between rounded-lg px-4 text-left text-base font-medium transition-colors ${active
                            ? 'bg-mist text-navy'
                            : 'text-ink hover:bg-mist hover:text-navy'
                          }`}
                      >
                        <span>{t(item.label)}</span>

                        <ChevronDown
                          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                            }`}
                        />
                      </button>

                      {/* Submenu */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-4 mt-1 overflow-hidden border-l-2 border-forest/30 pl-3"
                          >
                            {item.children.map((child) => (
                              <li key={child.to}>
                                <NavLink
                                  to={child.to}
                                  end={child.end ?? true}
                                  onClick={onClose}
                                  className={({ isActive }) =>
                                    `flex min-h-[44px] items-center rounded-lg px-3 text-[15px] transition-colors ${isActive
                                      ? 'bg-mist font-semibold text-navy'
                                      : 'text-ink hover:bg-mist hover:text-navy'
                                    }`
                                  }
                                >
                                  {t(child.label)}
                                </NavLink>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>

                    </li>
                  )
                })}

              </ul>
            </nav>

            {/* Fixed Bottom Actions */}
            <div className="shrink-0 space-y-3 border-t border-slate-200 bg-white p-4">

              <LanguageSwitcher className="w-full justify-center [&>button]:flex-1" />

              <Link
                to="/donate"
                onClick={onClose}
                className="btn-green flex min-h-[50px] w-full items-center justify-center rounded-lg text-base font-semibold"
              >
                {t('nav.donate')}
              </Link>

            </div>

          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}


export default function Navbar() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [openMenu, setOpenMenu] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  const closeAll = useCallback(() => {
    setOpenMenu(null)
    setDrawer(false)
  }, [])

  useEffect(() => {
    closeAll()
  }, [pathname, closeAll])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeAll()
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [closeAll])

  return (
    <header className={`sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-card' : ''}`}>
      <div className="container-x flex h-[68px] items-center justify-between gap-2 sm:h-[84px]">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label={t('brand.name')}>
          <Logo className="h-12 w-12 sm:h-16 sm:w-16" />
          <span className="hidden min-w-0 flex-col leading-tight 2xl:flex">
            <span className="truncate text-[15px] font-bold text-navy">{t('brand.name')}</span>
            <span className="truncate text-xs text-muted">{t('brand.domain')}</span>
          </span>
        </Link>

        <nav ref={navRef} aria-label={t('nav.primary')} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <DesktopItem
                key={item.id}
                item={item}
                open={openMenu === item.id}
                onOpen={setOpenMenu}
                onClose={() => setOpenMenu(null)}
                pathname={pathname}
                t={t}
              />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <Link to="/donate" className="btn-green btn-sm hidden sm:inline-flex">
            {t('nav.donate')}
          </Link>
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-label={t('nav.menu')}
            aria-expanded={drawer}
            className="grid h-11 w-11 place-items-center rounded-lg text-navy hover:bg-mist xl:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} pathname={pathname} t={t} />
    </header>
  )
}
