import { Search } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { cx } from '../../utils/helpers'

function chipClass(active) {
  return cx(
    'cursor-pointer rounded-full px-3 py-2 text-sm font-semibold',
    active ? 'bg-primary text-white' : 'bg-white text-ink ring-1 ring-line hover:bg-primary-light',
  )
}

export function BlogSearch({ query, onQuery, category, onCategory, categories }) {
  const { t } = useLanguage()

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end">
      <div>
        <label htmlFor="blog-search" className="mb-2 block text-sm font-semibold">{t('blogPage.searchLabel')}</label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" size={18} aria-hidden="true" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder={t('blogPage.searchPlaceholder')}
            className="w-full rounded-full border border-line bg-white py-3 pr-4 pl-10"
          />
        </div>
      </div>
      <div>
        <p id="blog-filter-label" className="mb-2 text-sm font-semibold">{t('blogPage.filterLabel')}</p>
        <div role="group" aria-labelledby="blog-filter-label" className="flex flex-wrap gap-2">
          <button type="button" className={chipClass(category === 'all')} aria-pressed={category === 'all'} onClick={() => onCategory('all')}>
            {t('blogPage.all')}
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={chipClass(category === item)}
              aria-pressed={category === item}
              onClick={() => onCategory(item)}
            >
              {t(`blogPage.categories.${item}`)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
