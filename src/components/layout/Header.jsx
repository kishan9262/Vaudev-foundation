import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { siteConfig } from '../../data/siteConfig'
import { useLanguage } from '../../hooks/useLanguage'
import { Button } from '../common/Button'
import { Logo } from '../common/Logo'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const { t, tx } = useLanguage()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [menuPath, setMenuPath] = useState(location.pathname)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)

  if (open && menuPath !== location.pathname) {
    setMenuPath(location.pathname)
    setOpen(false)
  }

  const closeMenu = useCallback(() => setOpen(false), [])
  const toggleMenu = useCallback(() => {
    setMenuPath(location.pathname)
    setOpen((value) => !value)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 flex-1 items-center gap-3 lg:flex-none">
          <Logo className="h-11 w-11 shrink-0" />
          <span className="line-clamp-2 text-sm font-semibold leading-tight text-ink sm:text-base">
            {tx(siteConfig.name)}
          </span>
        </Link>

        <nav aria-label={t('nav.primary')} className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `shrink-0 rounded-full px-2.5 py-2 text-sm font-semibold whitespace-nowrap ${isActive ? 'text-primary' : 'text-ink/80 hover:text-primary'}`
              }
            >
              {({ isActive }) => (
                <span className="flex flex-col items-center">
                  {t(link.key)}
                  <span className={`mt-1 h-0.5 w-full rounded-full ${isActive ? 'bg-secondary' : 'bg-transparent'}`} />
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden md:block">
          <LanguageSwitcher />
        </div>

        <Button to="/donate" variant="secondary" className="!px-3 sm:!px-5">
          <span className="sm:hidden">{t('nav.donateShort')}</span>
          <span className="hidden sm:inline">{t('nav.donate')}</span>
        </Button>

        <button
          type="button"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          onClick={toggleMenu}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>
      <MobileMenu open={open} onClose={closeMenu} />
    </header>
  )
}
