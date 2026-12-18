import { LANGUAGES } from '../../utils/constants'
import { useLanguage } from '../../hooks/useLanguage'

export function LanguageSwitcher({ className = '' }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div role="group" aria-label={t('language.label')} className={`inline-flex rounded-full bg-surface p-1 ${className}`}>
      {LANGUAGES.map((item) => {
        const active = language === item.code
        return (
          <button
            key={item.code}
            type="button"
            aria-pressed={active}
            onClick={() => setLanguage(item.code)}
            className={`min-h-9 cursor-pointer rounded-full px-2.5 text-xs font-bold ${active ? 'bg-primary text-white' : 'text-ink hover:bg-white'}`}
          >
            <span className="sr-only">{item.label}</span>
            <span aria-hidden="true">{item.short}</span>
          </button>
        )
      })}
    </div>
  )
}
