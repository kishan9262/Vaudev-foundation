import { useState } from 'react'
import { Link } from 'react-router-dom'
import { blogCategories, getPublishedPosts } from '../data/blogPosts'
import { images } from '../utils/images'
import { BLOG_PAGE_SIZE } from '../utils/constants'
import { blogSearchText, formatDate, formatMessage } from '../utils/helpers'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { BlogGrid } from '../components/blog/BlogGrid'
import { BlogSearch } from '../components/blog/BlogSearch'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { Note } from '../components/common/Note'
import { PageHero } from '../components/common/PageHero'

export default function Blog() {
  const { t, tx, language } = useLanguage()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [visible, setVisible] = useState(BLOG_PAGE_SIZE)
  const [filterKey, setFilterKey] = useState(`all||${language}`)
  const nextKey = `${category}|${query}|${language}`

  if (filterKey !== nextKey) {
    setFilterKey(nextKey)
    setVisible(BLOG_PAGE_SIZE)
  }

  usePageMeta({
    title: t('meta.blogTitle'),
    description: t('meta.blogDescription'),
    path: '/blog',
  })

  const needle = query.trim().toLocaleLowerCase()
  const matched = getPublishedPosts().filter((post) => {
    const categoryMatches = category === 'all' || post.category === category
    const textMatches = !needle || blogSearchText(post).includes(needle)
    return categoryMatches && textMatches
  })
  const featured = matched.find((post) => post.featured) || null
  const rest = matched.filter((post) => post !== featured)
  const shown = rest.slice(0, visible)

  return (
    <>
      <PageHero title={t('blogPage.heroTitle')} text={t('blogPage.heroText')} image={images.books} imageAlt={tx(getPublishedPosts().find((post) => post.image === 'books').imageAlt)} />
      <section className="py-16 md:py-20">
        <Container>
          <Note>{t('blogPage.sampleNote')}</Note>
          <div className="mt-8">
            <BlogSearch
              query={query}
              onQuery={setQuery}
              category={category}
              onCategory={setCategory}
              categories={blogCategories}
            />
          </div>

          {matched.length === 0 ? (
            <p className="mt-10 text-muted">{t('blogPage.empty')}</p>
          ) : (
            <>
              <p className="mt-6 text-sm text-muted" aria-live="polite">
                {formatMessage(t('blogPage.showing'), { visible: (featured ? 1 : 0) + shown.length, total: matched.length })}
              </p>
              {featured ? (
                <article className="mt-6 overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-ink/5">
                  <Link to={`/blog/${featured.slug}`} className="grid md:grid-cols-2">
                    <img src={images[featured.image]} alt={tx(featured.imageAlt)} className="h-full min-h-64 w-full object-cover" />
                    <div className="flex flex-col p-6 md:p-8">
                      <div className="flex flex-wrap gap-2 text-xs font-semibold">
                        <span className="rounded-full bg-primary px-2 py-0.5 text-white">{t('blogPage.featured')}</span>
                        {featured.sample ? <span className="rounded-full bg-secondary/25 px-2 py-0.5 text-ink">{t('common.sample')}</span> : null}
                        <span className="text-primary">{t(`blogPage.categories.${featured.category}`)}</span>
                        <time dateTime={featured.date} className="text-muted">{formatDate(featured.date, language)}</time>
                      </div>
                      <h2 className="mt-4 text-3xl font-semibold">{tx(featured.title)}</h2>
                      <p className="mt-3 flex-1 leading-relaxed text-muted">{tx(featured.excerpt)}</p>
                      <span className="mt-6 text-sm font-semibold text-primary">{t('common.readMore')}</span>
                    </div>
                  </Link>
                </article>
              ) : null}
              {shown.length > 0 ? (
                <div className="mt-8">
                  <BlogGrid posts={shown} />
                </div>
              ) : null}
              {shown.length < rest.length ? (
                <div className="mt-8 text-center">
                  <Button type="button" variant="outline" onClick={() => setVisible((count) => count + BLOG_PAGE_SIZE)}>
                    {t('blogPage.loadMore')}
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </Container>
      </section>
    </>
  )
}
