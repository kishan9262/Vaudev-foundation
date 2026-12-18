import { DonationCTASection } from '../components/home/DonationCTASection'
import { FocusAreasSection } from '../components/home/FocusAreasSection'
import { GalleryPreviewSection } from '../components/home/GalleryPreviewSection'
import { HeroSection } from '../components/home/HeroSection'
import { ImpactSection } from '../components/home/ImpactSection'
import { IntroductionSection } from '../components/home/IntroductionSection'
import { LatestUpdatesSection } from '../components/home/LatestUpdatesSection'
import { MissionVisionSection } from '../components/home/MissionVisionSection'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  const { t } = useLanguage()
  usePageMeta({
    title: t('hero.title'),
    description: t('meta.homeDescription'),
    path: '/',
  })

  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <MissionVisionSection />
      <FocusAreasSection />
      <ImpactSection />
      <LatestUpdatesSection />
      <GalleryPreviewSection />
      <DonationCTASection />
    </>
  )
}
