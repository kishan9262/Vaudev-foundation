import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { activities } from '../src/data/activities.js'
import { blogPosts } from '../src/data/blogPosts.js'
import { siteConfig } from '../src/data/siteConfig.js'

const root = dirname(fileURLToPath(import.meta.url))
const paths = [
  '/',
  '/about',
  '/activities',
  '/blog',
  '/gallery',
  '/donate',
  '/contact',
  ...activities.map((item) => `/activities/${item.slug}`),
  ...blogPosts.map((item) => `/blog/${item.slug}`),
]

const body = paths
  .map((path) => `  <url><loc>${siteConfig.url}${path === '/' ? '/' : path}</loc></url>`)
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`

writeFileSync(join(root, '../public/sitemap.xml'), xml)
console.log(`Wrote ${paths.length} urls to public/sitemap.xml`)
