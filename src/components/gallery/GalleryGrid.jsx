import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'

export function GalleryGrid({ items, onOpen }) {
  const { tx } = useLanguage()

  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {items.map((item, index) => (
        <li key={item.id}>
          <button
            type="button"
            aria-label={tx(item.alt)}
            onClick={() => onOpen(index)}
            className="group block w-full cursor-pointer overflow-hidden rounded-[1.5rem] text-left"
          >
            <img
              src={images[item.image]}
              alt=""
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </button>
        </li>
      ))}
    </ul>
  )
}
