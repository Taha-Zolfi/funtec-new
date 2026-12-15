// Run against a local production build with node scripts/check-public.mjs http://localhost:3000
import assert from 'node:assert/strict'
const base = process.argv[2] || 'http://localhost:3000'
const xml = await (await fetch(base + '/sitemap.xml')).text()
const paths = [...xml.matchAll(/<loc>https:\/\/funtec.ir([^<]*)<\/loc>/g)].map(
  (m) => decodeURI(m[1]) || '/',
)
assert(paths.length >= 17)
assert.equal(paths.length, new Set(paths).size)
let errors = 0
for (const path of paths) {
  try {
    const response = await fetch(base + path, { redirect: 'manual' })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.equal((html.match(/<h1(?:\s|>)/gi) || []).length, 1, 'expected one server-rendered heading')
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(decodeURI(new URL(canonical).href), 'https://funtec.ir' + path)
    assert(!html.match(/<meta name="robots" content="[^"]*noindex/))
    assert(!html.includes('YOUR_GOOGLE_VERIFICATION_CODE'))
    for (const [, json] of html.matchAll(
      /<script[^>]+type="application\/ld\+json"[^>]*>([^<]+)<\/script>/g,
    ))
      JSON.parse(json)
  } catch (error) {
    console.error(path, error.message)
    errors++
  }
}
console.log(paths.length, 'sitemap pages checked,', errors, 'failures')
process.exitCode = errors ? 1 : 0
