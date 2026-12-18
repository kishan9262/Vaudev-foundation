import { useEffect } from 'react'
import { siteConfig } from '../data/siteConfig'
import { OG_LOCALES } from '../utils/constants'
import { useLanguage } from './useLanguage'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

export function usePageMeta({ title, description, path }) {
  const { language, tx } = useLanguage()

  useEffect(() => {
    const siteName = tx(siteConfig.name)
    const fullTitle = title ? `${title} | ${siteName}` : siteName
    const url = `${siteConfig.url}${path === '/' ? '/' : path}`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', siteName)
    upsertMeta('property', 'og:locale', OG_LOCALES[language] || OG_LOCALES.en)
    upsertMeta('property', 'og:image', `${siteConfig.url}/images/og-cover.jpg`)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', `${siteConfig.url}/images/og-cover.jpg`)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [description, language, path, title, tx])
}
