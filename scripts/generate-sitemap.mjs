// Writes public/sitemap.xml and public/robots.txt from data/data.json. Runs before every build.
import { readFileSync, writeFileSync } from 'node:fs'

const site = (process.env.VITE_SITE_URL || 'https://job-search-blog-post.vercel.app').replace(/\/$/, '')
const data = JSON.parse(readFileSync(new URL('../data/data.json', import.meta.url), 'utf8'))
const paths = ['/', '/interviews', '/portfolio', '/blog', '/about', ...(data.blogsPosts ?? []).map(p => `/blog/${encodeURIComponent(p.id)}`)]

const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>${escape(site + p)}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), sitemap)
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
if (!site) console.warn('generate-sitemap: VITE_SITE_URL is not set, sitemap uses relative URLs')
