import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getActivityBySlug, getRelatedActivities } from '../data/activities'
import { images } from '../utils/images'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { ActivityGrid } from '../components/activities/ActivityGrid'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { Icon } from '../components/common/Icon'
import { Note } from '../components/common/Note'
import { PageHero } from '../components/common/PageHero'

export default function ActivityDetails() {
  const { slug } = useParams()
  const activity = getActivityBySlug(slug)
  const { t, tx, txList } = useLanguage()

  usePageMeta({
    title: activity ? tx(activity.title) : t('activitiesPage.notFoundTitle'),
    description: activity ? tx(activity.summary) : t('activitiesPage.notFoundText'),
    path: `/activities/${slug || ''}`,
  })

  if (!activity) {
    return (
      <Container className="py-24">
        <h1 className="text-4xl font-semibold">{t('activitiesPage.notFoundTitle')}</h1>
        <p className="mt-4 text-muted">{t('activitiesPage.notFoundText')}</p>
        <Button to="/activities" className="mt-8">{t('activitiesPage.back')}</Button>
      </Container>
    )
  }

  const related = getRelatedActivities(activity.slug)

  return (
    <>
      <PageHero
        title={tx(activity.title)}
        text={tx(activity.summary)}
        image={images[activity.image]}
        imageAlt={tx(activity.imageAlt)}
        crumbs={[
          { to: '/', label: t('nav.home') },
          { to: '/activities', label: t('nav.activities') },
        ]}
        meta={(
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
            <Icon name={activity.icon} size={16} />
            {tx(activity.categoryLabel)}
          </span>
        )}
      />
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <article>
            <Link to="/activities" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              {t('activitiesPage.back')}
            </Link>
            <Note className="mt-6">{t('activitiesPage.purposeNote')}</Note>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/90">
              {txList(activity.body).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
          <aside className="h-fit rounded-[1.75rem] bg-surface p-6">
            <h2 className="text-xl font-semibold">{t('activitiesPage.highlights')}</h2>
            <ul className="mt-4 space-y-3">
              {txList(activity.highlights).map((item) => (
                <li key={item} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium">{item}</li>
              ))}
            </ul>
            <Button to="/donate" variant="secondary" className="mt-6 w-full">{t('nav.donate')}</Button>
          </aside>
        </Container>
      </section>
      <section className="bg-surface py-16">
        <Container>
          <h2 className="text-3xl font-semibold">{t('activitiesPage.related')}</h2>
          <div className="mt-8">
            <ActivityGrid activities={related} />
          </div>
        </Container>
      </section>
    </>
  )
}
