import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { formatDate } from '../../utils/helpers'

export function BlogCard({ post }) {
  const { t, tx, language } = useLanguage()

  return (
    <article className="h-full overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-ink/5">
      <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col">
        <img
          src={images[post.image]}
          alt={tx(post.imageAlt)}
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {post.sample ? <span className="rounded-full bg-secondary/25 px-2 py-0.5 text-ink">{t('common.sample')}</span> : null}
            <span className="text-primary">{t(`blogPage.categories.${post.category}`)}</span>
            <time dateTime={post.date} className="font-medium text-muted">{formatDate(post.date, language)}</time>
          </div>
          <h2 className="mt-3 text-xl font-semibold">{tx(post.title)}</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{tx(post.excerpt)}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            {t('common.readMore')}
            <ChevronRight size={16} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
