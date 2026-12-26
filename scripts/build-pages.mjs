// Writes one HTML file per route into dist/, plus sitemap.xml. Runs after `vite build`.
//
// GitHub Pages only has index.html to serve, so /skills or /projects/x answered 404 and
// 404.html bounced the visitor home, where the router took over. People never noticed,
// but a search engine drops a page that answers 404, and a link shared anywhere showed no
// preview. A real file per route answers 200 and carries its own title and description.
//
// The body is the same app in all of them. 404.html stays for addresses that do not exist.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { createServer } from 'vite'

const SITE = 'https://ismael-sallami.github.io'
const DIST = new URL('../dist/', import.meta.url)

// projects.js imports images, so it needs Vite to load it.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
})
let pages
try {
  const { mergeProjects } = await vite.ssrLoadModule('/src/data/projects.js')
  const { dict } = await vite.ssrLoadModule('/src/i18n/strings.js')
  const t = dict.es
  pages = [
    { path: 'projects', title: t.nav.projects, desc: t.projectsPage.intro },
    { path: 'skills', title: t.nav.skills, desc: t.skillsPage.intro },
    { path: 'certificates', title: t.nav.certificates, desc: t.certificatesPage.intro },
    { path: 'cv', title: 'CV', desc: t.cv.menuNote, unlisted: true },
    ...mergeProjects()
      .filter((p) => p.slug)
      .map((p) => ({ path: `projects/${p.slug}`, title: p.title, desc: p.short || p.desc || p.title })),
  ]
} finally {
  await vite.close()
}

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Search engines cut a description at about 160 characters; cut it at a word instead.
const clip = (s) => (s.length <= 160 ? s : `${s.slice(0, 157).replace(/\s+\S*$/, '')}...`)

const template = readFileSync(new URL('index.html', DIST), 'utf8')

// Fails when index.html loses a tag this relies on, rather than publishing the wrong one.
function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has nothing matching ${pattern}`)
  return html.replace(pattern, (_, before, after) => `${before}${value}${after}`)
}

function write(file, text) {
  const url = new URL(file, DIST)
  mkdirSync(dirname(url.pathname), { recursive: true })
  writeFileSync(url, text)
}

for (const page of pages) {
  const title = escape(`${page.title} · Ismael Sallami`)
  const desc = escape(clip(page.desc))
  const url = `${SITE}/${page.path}`
  let html = template
  html = replace(html, /(<title>)[^<]*(<\/title>)/, title)
  html = replace(html, /(<meta name="description" content=")[^"]*(")/, desc)
  html = replace(html, /(<meta property="og:title" content=")[^"]*(")/, title)
  html = replace(html, /(<meta property="og:description" content=")[^"]*(")/, desc)
  html = replace(html, /(<meta property="og:url" content=")[^"]*(")/, url)
  html = replace(html, /(<link rel="canonical" href=")[^"]*(")/, url)
  if (page.unlisted) html = replace(html, /(<meta name="robots" content=")[^"]*(")/, 'noindex, follow')
  write(`${page.path}.html`, html)
  // projects/ is also a folder, so /projects/ needs an index of its own.
  if (page.path === 'projects') write('projects/index.html', html)
}

const listed = ['', ...pages.filter((p) => !p.unlisted).map((p) => p.path)]
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed
    .map((path) => `  <url><loc>${SITE}/${path}</loc></url>`)
    .join('\n')}\n</urlset>\n`
)
console.log(`${pages.length} pages and a sitemap with ${listed.length} addresses`)
