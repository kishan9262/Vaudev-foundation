import { useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'

export function Lightbox({ items, index, onClose, onChange }) {
  const { t, tx } = useLanguage()
  const closeRef = useRef(null)
  const item = index === null ? null : items[index]

  useEffect(() => {
    if (!item) return undefined
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [index, item, items.length, onChange, onClose])

  if (!item) return null

  return (
    <div className="fade-in fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={t('galleryPage.dialog')}>
      <button type="button" className="absolute inset-0 bg-ink/90" aria-label={t('galleryPage.close')} onClick={onClose} />
      <div className="relative z-10 w-full max-w-5xl">
        <div className="mb-3 flex items-center justify-between text-white">
          <p className="text-sm">{index + 1} / {items.length}</p>
          <button
            ref={closeRef}
            type="button"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            onClick={onClose}
            aria-label={t('galleryPage.close')}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <figure className="overflow-hidden rounded-[1.5rem] bg-black">
          <img src={images[item.image]} alt={tx(item.alt)} className="max-h-[70vh] w-full object-contain" />
          <figcaption className="bg-ink px-4 py-3 text-sm text-white/85">{tx(item.caption)}</figcaption>
        </figure>
        {items.length > 1 ? (
          <div className="mt-3 flex justify-between gap-3">
            <button type="button" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink" onClick={() => onChange((index - 1 + items.length) % items.length)}>
              <ChevronLeft size={18} aria-hidden="true" />
              {t('galleryPage.prev')}
            </button>
            <button type="button" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink" onClick={() => onChange((index + 1) % items.length)}>
              {t('galleryPage.next')}
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
