import { useLanguage } from '../../hooks/useLanguage'

export function Loader() {
  const { t } = useLanguage()
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status">
      <span className="sr-only">{t('common.loading')}</span>
      <span className="h-11 w-11 animate-spin rounded-full border-4 border-primary-light border-t-primary" />
    </div>
  )
}
