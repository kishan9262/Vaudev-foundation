import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'

export default function NotFound() {
  const { t } = useLanguage()
  usePageMeta({
    title: t('meta.notFoundTitle'),
    description: t('meta.notFoundDescription'),
    path: '/404',
  })

  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold text-secondary">404</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{t('notFound.title')}</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted">{t('notFound.text')}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/">{t('notFound.cta')}</Button>
        <Button to="/contact" variant="outline">{t('nav.contact')}</Button>
      </div>
    </Container>
  )
}
