import { useCallback, useState } from 'react'
import { galleryCategories, galleryItems } from '../data/gallery'
import { images } from '../utils/images'
import { cx, formatMessage } from '../utils/helpers'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { Container } from '../components/common/Container'
import { Note } from '../components/common/Note'
import { PageHero } from '../components/common/PageHero'
import { GalleryGrid } from '../components/gallery/GalleryGrid'
import { Lightbox } from '../components/gallery/Lightbox'

function chipClass(active) {
  return cx(
    'cursor-pointer rounded-full px-3 py-2 text-sm font-semibold',
    active ? 'bg-primary text-white' : 'bg-white text-ink ring-1 ring-line hover:bg-primary-light',
  )
}

export default function Gallery() {
  const { t, tx } = useLanguage()
  const cover = galleryItems.find((item) => item.id === 'gathering')
  const [category, setCategory] = useState('all')
  const [index, setIndex] = useState(null)
  const items = galleryItems.filter((item) => category === 'all' || item.category === category)
  const close = useCallback(() => setIndex(null), [setIndex])
  const change = useCallback((next) => setIndex(next), [setIndex])

  usePageMeta({
    title: t('meta.galleryTitle'),
    description: t('meta.galleryDescription'),
    path: '/gallery',
  })

  return (
    <>
      <PageHero title={t('galleryPage.heroTitle')} text={t('galleryPage.heroText')} image={images.events} imageAlt={tx(cover.alt)} />
      <section className="py-16 md:py-20">
        <Container>
          <Note>{t('galleryPage.note')}</Note>
          <div className="mt-8">
            <p id="gallery-filter-label" className="mb-2 text-sm font-semibold">{t('galleryPage.filterLabel')}</p>
            <div role="group" aria-labelledby="gallery-filter-label" className="flex flex-wrap gap-2">
              <button type="button" className={chipClass(category === 'all')} aria-pressed={category === 'all'} onClick={() => { setCategory('all'); setIndex(null) }}>
                {t('galleryPage.all')}
              </button>
              {galleryCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={chipClass(category === item)}
                  aria-pressed={category === item}
                  onClick={() => { setCategory(item); setIndex(null) }}
                >
                  {t(`galleryPage.categories.${item}`)}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">{formatMessage(t('galleryPage.showing'), { count: items.length })}</p>
          {items.length === 0 ? (
            <p className="mt-8 text-muted">{t('galleryPage.empty')}</p>
          ) : (
            <div className="mt-6">
              <GalleryGrid items={items} onOpen={setIndex} />
            </div>
          )}
        </Container>
      </section>
      <Lightbox items={items} index={index} onClose={close} onChange={change} />
    </>
  )
}
