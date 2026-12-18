import { contactDetails } from '../../data/contact'
import { useLanguage } from '../../hooks/useLanguage'
import { isHttpUrl } from '../../utils/helpers'

const iconPaths = {
  facebook: 'M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z',
  instagram: '',
  youtube: '',
  x: 'M5 5l6.2 7.4L5.4 19H7l4.4-4.8L15.4 19H19l-6.5-7.8L18.4 5H16.8l-4 4.4L9.2 5H5z',
}

function SocialGlyph({ type }) {
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (type === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="7" width="18" height="10" rx="3" />
        <path d="M11 10.2v3.6l3.4-1.8z" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path fill="currentColor" d={iconPaths[type]} />
    </svg>
  )
}

const links = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'x', label: 'X' },
]

export function SocialLinks({ showEmpty = false, light = false }) {
  const { t } = useLanguage()
  const items = links.filter((item) => isHttpUrl(contactDetails.social[item.id]))

  if (!items.length) {
    return showEmpty ? <p className={`text-sm ${light ? 'text-white/75' : 'text-muted'}`}>{t('contactPage.socialEmpty')}</p> : null
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={contactDetails.social[item.id]}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${light ? 'bg-white/10 text-white hover:bg-white hover:text-primary' : 'bg-surface text-ink hover:bg-primary-light hover:text-primary'}`}
          >
            <SocialGlyph type={item.id} />
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
