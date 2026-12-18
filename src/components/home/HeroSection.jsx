import { ArrowRight } from 'lucide-react'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative isolate min-h-[640px] overflow-hidden bg-primary-dark text-white lg:min-h-[760px]">
      <img
        src={images.hero}
        alt={t('hero.imageAlt')}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-primary-dark/75 to-primary/25" />
      <Container className="relative flex min-h-[640px] items-center py-20 lg:min-h-[760px]">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold text-secondary">{t('intro.eyebrow')}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">{t('hero.title')}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{t('hero.text')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/donate" variant="secondary">
              {t('hero.donate')}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button to="/activities" variant="light">
              {t('hero.explore')}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
