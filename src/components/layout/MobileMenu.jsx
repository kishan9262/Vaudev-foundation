import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { useLanguage } from '../../hooks/useLanguage'
import { Button } from '../common/Button'
import { LanguageSwitcher } from './LanguageSwitcher'

export function MobileMenu({ open, onClose }) {
  const { t } = useLanguage()
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const items = [...panelRef.current.querySelectorAll('a[href], button')]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return createPortal(
    <div className={`fixed inset-0 z-[60] overflow-hidden xl:hidden ${open ? '' : 'pointer-events-none'}`} inert={!open}>
      <button
        type="button"
        className={`absolute inset-0 bg-ink/50 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
        aria-label={t('nav.closeMenu')}
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />
      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t('nav.mobile')}
        className={`absolute top-0 right-0 flex h-full w-[min(100%,22rem)] flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <LanguageSwitcher />
          <button
            ref={closeRef}
            type="button"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full hover:bg-surface"
            onClick={onClose}
            aria-label={t('nav.closeMenu')}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={t('nav.mobile')} className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-primary-light text-primary' : 'text-ink hover:bg-surface'}`
              }
            >
              {t(link.key)}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-line p-4">
          <Button to="/donate" variant="secondary" className="w-full" onClick={onClose}>
            {t('nav.donate')}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
