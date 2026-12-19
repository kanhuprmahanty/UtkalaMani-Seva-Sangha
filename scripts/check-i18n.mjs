/**
 * Verifies that en.js and or.js have identical structure, and that every
 * static t('...') key used in src/ exists. Run: npm run check:i18n
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = new URL('../src/', import.meta.url).pathname
const en = (await import(pathToFileURL(join(root, 'translations/en.js')))).default
const or = (await import(pathToFileURL(join(root, 'translations/or.js')))).default
const campaignIds = [...readFileSync(join(root, 'data/campaigns.js'), 'utf8').matchAll(/id: '([^']+)'/g)].map((m) => m[1])

const problems = []
const walk = (a, b, path) => {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return problems.push(`Array mismatch at ${path}`)
    a.forEach((v, i) => typeof v === 'object' && walk(v, b[i], `${path}[${i}]`))
    return
  }
  if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return problems.push(`Missing object at ${path}`)
    for (const k of Object.keys(a)) k in b ? walk(a[k], b[k], path ? `${path}.${k}` : k) : problems.push(`Missing in or.js: ${path}.${k}`)
    for (const k of Object.keys(b)) k in a || problems.push(`Extra in or.js: ${path}.${k}`)
    return
  }
  if (typeof b !== typeof a || (typeof a === 'string' && !b.trim())) problems.push(`Bad value at ${path}`)
  if (typeof a === 'string') {
    const ph = (s) => (s.match(/\{\{\w+\}\}/g) || []).sort().join()
    if (ph(a) !== ph(b)) problems.push(`Placeholder mismatch at ${path}`)
  }
}
walk(en, or, '')

const lookup = (d, key) => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), d)
const files = []
const scan = (dir) => readdirSync(dir).forEach((f) => (statSync(join(dir, f)).isDirectory() ? scan(join(dir, f)) : /\.jsx?$/.test(f) && files.push(join(dir, f))))
scan(root)
for (const f of files) {
  const src = readFileSync(f, 'utf8')
  for (const m of src.matchAll(/\bt\(\s*'([^'$]+)'/g)) lookup(en, m[1]) === undefined && problems.push(`Unknown key "${m[1]}" in ${f.replace(root, 'src/')}`)
}
// dynamic keys
const need = (k) => lookup(en, k) === undefined && problems.push(`Unknown dynamic key ${k}`)
campaignIds.forEach((id) => ['title', 'desc', 'details'].forEach((x) => need(`campaigns.items.${id}.${x}`)))
const imgKeys = [...readFileSync(join(root, 'data/images.js'), 'utf8').matchAll(/^\s{2}(\w+): pexels/gm)].map((m) => m[1])
imgKeys.forEach((k) => need(`alt.${k}`))
;[...readFileSync(join(root, 'data/gallery.js'), 'utf8').matchAll(/id: '(g\d+)'/g)].forEach((m) => need(`gallery.captions.${m[1]}`))
;[...readFileSync(join(root, 'data/events.js'), 'utf8').matchAll(/id: '(e\d+)'/g)].forEach((m) => need(`events.items.${m[1]}.title`))

if (problems.length) {
  console.error(`i18n check FAILED (${problems.length}):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log('i18n check passed: en.js and or.js match; all referenced keys exist.')
