import { Link } from 'react-router-dom'
import { getPublishedPosts } from '../../data/blogPosts'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { formatDate } from '../../utils/helpers'
import { Button } from '../common/Button'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function LatestUpdatesSection() {
  const { t, tx, language } = useLanguage()
  const posts = getPublishedPosts().slice(0, 3)

  return (
    <section className="bg-surface py-16 md:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle eyebrow={t('news.eyebrow')} title={t('news.title')} text={t('news.text')} />
          <Button to="/blog" variant="outline" className="shrink-0">{t('news.viewAll')}</Button>
        </div>
        {posts.length === 0 ? (
          <p className="mt-8 text-muted">{t('news.empty')}</p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <article key={post.slug} className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-ink/5">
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
                    <h3 className="mt-3 text-lg font-semibold">{tx(post.title)}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{tx(post.excerpt)}</p>
                    <span className="mt-4 text-sm font-semibold text-primary">{t('news.readMore')}</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}
