import { activities } from '../data/activities'
import { images } from '../utils/images'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { ActivityGrid } from '../components/activities/ActivityGrid'
import { Container } from '../components/common/Container'
import { Note } from '../components/common/Note'
import { PageHero } from '../components/common/PageHero'

export default function Activities() {
  const { t } = useLanguage()
  usePageMeta({
    title: t('meta.activitiesTitle'),
    description: t('meta.activitiesDescription'),
    path: '/activities',
  })

  return (
    <>
      <PageHero title={t('activitiesPage.heroTitle')} text={t('activitiesPage.heroText')} image={images.community} imageAlt={t('hero.imageAlt')} />
      <section className="py-16 md:py-20">
        <Container>
          <Note>{t('activitiesPage.purposeNote')}</Note>
          <div className="mt-8">
            <ActivityGrid activities={activities} />
          </div>
        </Container>
      </section>
    </>
  )
}
