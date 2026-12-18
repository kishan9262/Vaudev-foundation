import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { Icon } from '../common/Icon'

export function ActivityCard({ activity }) {
  const { t, tx } = useLanguage()

  return (
    <article className="h-full overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-ink/5">
      <Link to={`/activities/${activity.slug}`} className="group flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={images[activity.image]}
            alt={tx(activity.imageAlt)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Icon name={activity.icon} size={16} />
            {tx(activity.categoryLabel)}
          </div>
          <h2 className="mt-2 text-xl font-semibold">{tx(activity.title)}</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{tx(activity.summary)}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            {t('common.readMore')}
            <ChevronRight size={16} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
