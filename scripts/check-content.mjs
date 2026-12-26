// Validates the two content files that are edited by hand: src/data/experience.json and
// src/data/skills.json (with skills.categories.json).
//
// Run by deploy.yml, or by hand with `npm run check:content`. A bad role does not break
// one section: App.jsx sends every unknown route to Home, so it takes the whole site with
// it. A red deploy is the better failure.

import { readFile } from 'node:fs/promises'

const read = async (name) => JSON.parse(await readFile(new URL(`../src/data/${name}`, import.meta.url), 'utf8'))

const errors = []
const check = (ok, message) => { if (!ok) errors.push(message) }
const filled = (v) => typeof v === 'string' && v.trim() !== ''
const unsafe = (url) => /^\s*(javascript|data|vbscript):/i.test(url)

function realDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return false
  const d = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

// --- roles ---------------------------------------------------------------------------

const roles = await read('experience.json')
const projects = await read('projects.generated.json')
const routes = new Set(['/', '/projects', '/skills', '/certificates', '/cv', ...projects.map((p) => `/projects/${p.slug}`)])

check(Array.isArray(roles) && roles.length > 0, 'experience.json: no roles')
const ids = new Set()
for (const r of roles) {
  const at = `experience.json, ${r.id ?? '?'}`
  check(/^[a-z0-9-]+$/.test(r.id ?? ''), `${at}: id takes lowercase letters, digits and hyphens`)
  check(!ids.has(r.id), `${at}: duplicate id`)
  ids.add(r.id)
  for (const f of ['role', 'org', 'dates', 'desc']) check(filled(r[f]), `${at}: "${f}" is missing`)
  check(Array.isArray(r.tags), `${at}: "tags" must be a list`)
  check(r.end === null || realDate(r.end), `${at}: "end" must be a real date like 2026-08-24, or null`)

  // An empty English value would blank the Spanish one instead of falling back to it.
  for (const [k, v] of Object.entries(r.en ?? {})) check(v.length > 0, `${at}: en.${k} is empty, remove it`)

  // An open role whose English dates still read in Spanish: it happened.
  check(!/actualidad/i.test(r.en?.dates ?? ''), `${at}: en.dates is in Spanish`)
  if (/actualidad/i.test(r.dates ?? '')) check(filled(r.en?.dates), `${at}: en.dates is missing`)

  const fig = r.figure
  if (!fig) continue
  check(filled(fig.value) && filled(fig.label), `${at}: the figure needs value and label`)
  if (fig.url) check(/^https?:\/\//.test(fig.url) && !unsafe(fig.url), `${at}: figure.url must start with https://`)
  if (fig.to) check(routes.has(fig.to), `${at}: there is no route ${fig.to}`)

  const texts = [fig.value, fig.label, r.en?.figureValue, r.en?.figureLabel].filter(Boolean).join(' ')
  const markers = [...texts.matchAll(/\{(\w+)\}/g)].map((m) => m[1])
  for (const m of markers) check(['prs', 'commits'].includes(m), `${at}: unknown marker {${m}}`)
  check(markers.length === 0 || filled(fig.source), `${at}: a {marker} needs figure.source`)
}

// --- skills --------------------------------------------------------------------------

const skills = await read('skills.json')
const categories = await read('skills.categories.json')
const slugs = new Set(categories.map((c) => c.slug))

for (const c of categories) check(c.slug && c.es && c.en, `skills.categories.json: incomplete ${JSON.stringify(c)}`)
// Home.jsx asks for these two by name.
for (const s of ['languages', 'infra']) check(slugs.has(s), `skills.categories.json: the home page needs "${s}"`)

const names = new Set()
for (const s of skills) {
  const at = `skills.json, ${s.name ?? '?'}`
  check(filled(s.name), `${at}: "name" is missing`)
  check(!names.has(s.name?.toLowerCase()), `${at}: listed twice`)
  names.add(s.name?.toLowerCase())
  check(slugs.has(s.category), `${at}: unknown category "${s.category}"`)
  check(/^https:\/\//.test(s.icon ?? '') || /^[a-z0-9+#.-]+$/.test(s.icon ?? ''), `${at}: icon must be a devicon slug or an https URL`)
  for (const [k, v] of Object.entries(s)) check(v !== '', `${at}: "${k}" is empty, remove it`)
}

if (errors.length > 0) {
  for (const e of errors) console.error(`FAIL  ${e}`)
  process.exit(1)
}
console.log(`ok    ${roles.length} roles, ${skills.length} skills in ${categories.length} categories`)
