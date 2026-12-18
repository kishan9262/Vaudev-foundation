import { Link } from 'react-router-dom'
import { activities } from '../../data/activities'
import { navLinks } from '../../data/navigation'
import { siteConfig } from '../../data/siteConfig'
import { useLanguage } from '../../hooks/useLanguage'
import { ContactFacts } from '../common/ContactFacts'
import { Container } from '../common/Container'
import { Logo } from '../common/Logo'
import { SocialLinks } from '../common/SocialLinks'

const year = new Date().getFullYear()

export function Footer() {
  const { t, tx } = useLanguage()

  return (
    <footer className="bg-ink text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-flex items-center gap-3">
            <Logo />
            <span className="text-base font-semibold leading-tight">{tx(siteConfig.name)}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">{tx(siteConfig.tagline)}</p>
          <div className="mt-5">
            <h2 className="text-sm font-semibold text-secondary">{t('footer.social')}</h2>
            <div className="mt-3">
              <SocialLinks showEmpty light />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-secondary">{t('footer.quickLinks')}</h2>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-white/80 hover:text-white">{t(link.key)}</Link>
              </li>
            ))}
            <li>
              <Link to="/donate" className="text-sm text-white/80 hover:text-white">{t('nav.donate')}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-secondary">{t('footer.focus')}</h2>
          <ul className="mt-4 space-y-2">
            {activities.map((activity) => (
              <li key={activity.slug}>
                <Link to={`/activities/${activity.slug}`} className="text-sm text-white/80 hover:text-white">
                  {tx(activity.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-secondary">{t('footer.contact')}</h2>
          <div className="mt-4">
            <ContactFacts light />
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-sm text-white/70">
          <p>© {year} {tx(siteConfig.name)}. {t('footer.rights')}</p>
        </Container>
      </div>
    </footer>
  )
}
