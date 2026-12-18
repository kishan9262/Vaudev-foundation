import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { getFeaturedActivities } from '../../data/activities'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { Container } from '../common/Container'
import { Icon } from '../common/Icon'
import { SectionTitle } from '../common/SectionTitle'

export function FocusAreasSection() {
  const { t, tx } = useLanguage()
  const areas = getFeaturedActivities()

  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionTitle eyebrow={t('focus.eyebrow')} title={t('focus.title')} text={t('focus.text')} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((activity) => (
            <article key={activity.slug} className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-ink/5">
              <Link to={`/activities/${activity.slug}`} className="group flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={images[activity.image]}
                    alt={tx(activity.imageAlt)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary shadow">
                    <Icon name={activity.icon} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold">{tx(activity.title)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{tx(activity.summary)}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {t('focus.readMore')}
                    <ChevronRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
