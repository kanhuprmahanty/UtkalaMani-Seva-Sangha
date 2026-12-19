import { useEffect, useRef, useState } from 'react'
import { FALLBACK_IMAGE, IMAGES } from '../../data/images'
import { useLanguage } from '../../context/LanguageContext'

/**
 * Image with lazy loading, fade-in, correct object-fit and a graceful fallback.
 * Use `name` (a key from data/images.js) to get URL + translated alt text, or pass `src` + `alt`.
 * The wrapper controls the size (give it an aspect ratio or height via className).
 */
export default function SmartImage({ name, src, alt, className = '', imgClassName = '', eager = false, fit = 'object-cover' }) {
  const { t } = useLanguage()
  const url = src || IMAGES[name]
  const text = alt ?? (name ? t(`alt.${name}`) : '')
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    setFailed(false)
    setLoaded(false)
  }, [url])

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [url])

  return (
    <div className={`overflow-hidden bg-mist ${className}`}>
      <img
        ref={ref}
        src={failed || !url ? FALLBACK_IMAGE : url}
        alt={text}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full ${fit} transition-opacity duration-500 ${loaded || failed ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </div>
  )
}
