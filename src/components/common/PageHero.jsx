import { Link } from 'react-router-dom'
import { images } from '../../utils/images'
import { useLanguage } from '../../hooks/useLanguage'
import { Container } from './Container'

export function PageHero({ title, text, image = images.ogCover, imageAlt = '', crumbs = [], meta = null }) {
  const { t } = useLanguage()
  const ancestors = crumbs.length ? crumbs : [{ to: '/', label: t('nav.home') }]

  return (
    <section className="relative isolate overflow-hidden bg-primary-dark text-white">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/88 to-primary/50" />
      <Container className="relative py-14 md:py-20">
        <nav aria-label={t('common.breadcrumb')}>
          <ol className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/80">
            {ancestors.map((crumb) => (
              <li key={`${crumb.to}-${crumb.label}`} className="flex items-center gap-2">
                <Link to={crumb.to} className="hover:text-white">{crumb.label}</Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li className="text-white" aria-current="page">{title}</li>
          </ol>
        </nav>
        {meta ? <div className="mb-4 flex flex-wrap items-center gap-2">{meta}</div> : null}
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        {text ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{text}</p> : null}
      </Container>
    </section>
  )
}
