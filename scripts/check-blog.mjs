// Run against a local production server with node scripts/check-blog.mjs [port].
// Inspect the original HTML, before client JavaScript can populate the archive.
import assert from 'node:assert/strict'
import { test } from 'node:test'

const server = 'http://127.0.0.1:' + (process.argv[2] || 3000)
const origin = 'https://funtec.ir'
async function html(path) {
  const response = await fetch(server + path, { redirect: 'manual' })
  assert.equal(response.status, 200, path)
  return response.text()
}

for (const locale of ['fa', 'en', 'ar']) {
  const prefix = locale === 'fa' ? '' : '/' + locale
  const path = prefix + '/blog'
  test(locale + ' archive is crawlable and its structured data matches the articles', async () => {
    const source = await html(path)
    assert.equal(source.match(/<h1[ >]/g)?.length, 1)
    assert.ok(source.includes('<link rel="canonical" href="' + origin + path + '"'))
    assert.ok(source.includes(`<meta name="robots" content="${locale === 'fa' ? 'index' : 'noindex'}, follow"`))
    const scripts = source.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)
    const graph = Array.from(scripts).flatMap(match => JSON.parse(match[1])['@graph'] || [])
    const archive = graph.find(item => item['@type'] === 'CollectionPage')
    const trail = graph.find(item => item['@type'] === 'BreadcrumbList')
    assert.equal(archive.inLanguage, locale)
    assert.equal(trail.itemListElement.at(-1).item, origin + path)
    const links = Array.from(source.matchAll(/<article\b[^>]*><a href="([^"]+)"/g), match => origin + match[1])
    assert.ok(links.length > 0)
    assert.equal(links.length, new Set(links).size)
    assert.deepEqual(archive.mainEntity.itemListElement.map(item => item.url), links)
    assert.ok((await html(path + '?q=laser')).includes('noindex, follow'))
  })

  test(locale + ' legacy archive preserves searches in a permanent redirect', async () => {
    for (const old of new Set([prefix + '/news', '/' + locale + '/news'])) {
      const response = await fetch(server + old + '?q=laser', { redirect: 'manual' })
      assert.equal(response.status, 308)
      assert.equal(new URL(response.headers.get('location'), server).href, server + path + '?q=laser')
    }
  })
}

test('sitemap lists canonical archives and Persian article URLs', async () => {
  const map = await html('/sitemap.xml')
  for (const prefix of ['', '/en', '/ar']) {
    assert.equal(map.includes('<loc>' + origin + prefix + '/blog</loc>'), prefix === '')
    assert.ok(!map.includes('<loc>' + origin + prefix + '/news</loc>'))
  }
  assert.ok(map.includes('<loc>' + origin + '/news/'))
})
