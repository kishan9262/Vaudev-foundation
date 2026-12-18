import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Copy } from 'lucide-react'
import { getPostBySlug, getRelatedPosts } from '../data/blogPosts'
import { images } from '../utils/images'
import { formatDate, shareLinks } from '../utils/helpers'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { BlogGrid } from '../components/blog/BlogGrid'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { Note } from '../components/common/Note'
import { PageHero } from '../components/common/PageHero'

export default function BlogDetails() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const { t, tx, txList, language } = useLanguage()
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  usePageMeta({
    title: post ? tx(post.title) : t('blogPage.notFoundTitle'),
    description: post ? tx(post.excerpt) : t('blogPage.notFoundText'),
    path: `/blog/${slug || ''}`,
  })

  if (!post) {
    return (
      <Container className="py-24">
        <h1 className="text-4xl font-semibold">{t('blogPage.notFoundTitle')}</h1>
        <p className="mt-4 text-muted">{t('blogPage.notFoundText')}</p>
        <Button to="/blog" className="mt-8">{t('blogPage.back')}</Button>
      </Container>
    )
  }

  const url = window.location.href
  const links = shareLinks(url, tx(post.title))
  const related = getRelatedPosts(post.slug)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setCopyFailed(false)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
      setCopyFailed(true)
    }
  }

  return (
    <>
      <PageHero
        title={tx(post.title)}
        text={tx(post.excerpt)}
        image={images[post.image]}
        imageAlt={tx(post.imageAlt)}
        crumbs={[
          { to: '/', label: t('nav.home') },
          { to: '/blog', label: t('nav.blog') },
        ]}
        meta={(
          <>
            {post.sample ? <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-ink">{t('common.sample')}</span> : null}
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-sm">{t(`blogPage.categories.${post.category}`)}</span>
            <time dateTime={post.date} className="text-sm">{formatDate(post.date, language)}</time>
          </>
        )}
      />
      <article className="py-16">
        <Container className="max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            {t('blogPage.back')}
          </Link>
          {post.sample ? <Note className="mt-6">{t('blogPage.sampleNote')}</Note> : null}
          <div className="mt-6 space-y-5 text-lg leading-relaxed">
            {txList(post.content).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="mt-10 border-t border-line pt-6">
            <h2 className="text-lg font-semibold">{t('blogPage.share')}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={links.whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-surface px-4 py-2 text-sm font-semibold hover:bg-primary-light">{t('blogPage.shareWhatsapp')}</a>
              <a href={links.facebook} target="_blank" rel="noreferrer" className="rounded-full bg-surface px-4 py-2 text-sm font-semibold hover:bg-primary-light">{t('blogPage.shareFacebook')}</a>
              <a href={links.email} className="rounded-full bg-surface px-4 py-2 text-sm font-semibold hover:bg-primary-light">{t('blogPage.shareEmail')}</a>
              <button type="button" onClick={copyLink} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? t('blogPage.copied') : t('blogPage.copyLink')}
              </button>
            </div>
            {copyFailed ? (
              <div className="mt-3">
                <p className="text-sm text-danger">{t('blogPage.copyFailed')}</p>
                <input readOnly value={url} className="mt-2 w-full rounded-2xl border border-line px-3 py-2 text-sm" aria-label={t('blogPage.copyLink')} />
              </div>
            ) : null}
          </div>
        </Container>
      </article>
      {related.length > 0 ? (
        <section className="bg-surface py-16">
          <Container>
            <h2 className="text-3xl font-semibold">{t('blogPage.related')}</h2>
            <div className="mt-8">
              <BlogGrid posts={related} />
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}
