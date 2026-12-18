import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

export function DonationCTASection() {
  const { t } = useLanguage()

  return (
    <section className="pb-16 md:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-white md:px-12 md:py-16">
          <img src={images.hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-primary/75" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{t('donateCta.title')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/90">{t('donateCta.text')}</p>
            <Button to="/donate" variant="secondary" className="mt-8">{t('donateCta.button')}</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
