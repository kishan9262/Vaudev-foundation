import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { contactDetails } from '../../data/contact'
import { useLanguage } from '../../hooks/useLanguage'
import { isConfigured } from '../../utils/helpers'

export function ContactFacts({ light = false }) {
  const { t, tx } = useLanguage()
  const muted = light ? 'text-white/75' : 'text-muted'
  const strong = light ? 'text-white' : 'text-ink'

  const items = [
    { icon: MapPin, label: t('contactPage.address'), value: tx(contactDetails.address) },
    {
      icon: Phone,
      label: t('contactPage.phone'),
      value: contactDetails.phone,
      href: isConfigured(contactDetails.phone) ? `tel:${contactDetails.phone.replace(/\s/g, '')}` : '',
    },
    {
      icon: Mail,
      label: t('contactPage.email'),
      value: contactDetails.email,
      href: isConfigured(contactDetails.email) ? `mailto:${contactDetails.email.trim()}` : '',
    },
    { icon: Clock, label: t('contactPage.hours'), value: tx(contactDetails.hours) },
  ]

  return (
    <dl className="space-y-4">
      {items.map((item) => {
        const ready = isConfigured(item.value)
        const Icon = item.icon
        return (
          <div key={item.label} className="flex gap-3">
            <Icon size={18} className={light ? 'mt-0.5 text-secondary' : 'mt-0.5 text-primary'} aria-hidden="true" />
            <div>
              <dt className={`text-sm ${muted}`}>{item.label}</dt>
              <dd className={`font-medium break-words ${ready ? strong : muted}`}>
                {ready && item.href ? (
                  <a href={item.href} className="hover:underline">{item.value}</a>
                ) : (
                  ready ? item.value : t('common.toBeUpdated')
                )}
              </dd>
            </div>
          </div>
        )
      })}
    </dl>
  )
}
