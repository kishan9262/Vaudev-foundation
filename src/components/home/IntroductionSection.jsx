import { Quote } from 'lucide-react'
import { aboutContent } from '../../data/about'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { Button } from '../common/Button'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function IntroductionSection() {
  const { t, tx } = useLanguage()

  return (
    <section className="py-16 md:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow={t('intro.eyebrow')} title={t('intro.title')} />
          <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{tx(aboutContent.homeLead)}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">{tx(aboutContent.homeSupport)}</p>
          <blockquote className="mt-6 rounded-3xl bg-surface px-5 py-4 text-ink">
            <Quote size={18} className="text-secondary" aria-hidden="true" />
            <p className="mt-2 text-lg font-medium leading-relaxed">{tx(aboutContent.quote)}</p>
          </blockquote>
          <Button to="/about" className="mt-8">{t('intro.cta')}</Button>
        </div>
        <div className="pr-4 pb-4">
          <div className="relative">
            <div className="absolute top-4 left-4 h-full w-full rounded-[2rem] bg-secondary/35" aria-hidden="true" />
            <img
              src={images.unity}
              alt={tx(aboutContent.homeImageAlt)}
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
