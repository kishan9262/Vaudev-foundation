import { Link } from 'react-router-dom'
import { getFeaturedGallery } from '../../data/gallery'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { Button } from '../common/Button'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function GalleryPreviewSection() {
  const { t, tx } = useLanguage()
  const items = getFeaturedGallery(5)

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle eyebrow={t('galleryPreview.eyebrow')} title={t('galleryPreview.title')} text={t('galleryPreview.text')} />
          <Button to="/gallery" variant="outline" className="shrink-0">{t('galleryPreview.view')}</Button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((item, index) => (
            <Link
              key={item.id}
              to="/gallery"
              aria-label={tx(item.alt)}
              className={`group relative overflow-hidden rounded-[1.5rem] ${index === 0 ? 'col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto' : 'aspect-[4/3]'}`}
            >
              <img
                src={images[item.image]}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
