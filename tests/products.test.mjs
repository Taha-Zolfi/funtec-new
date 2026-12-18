// Run with node --test tests/*.test.mjs after a production build.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const origin = 'https://funtec.ir'
const paths = { fa: '/products', en: '/en/products', ar: '/ar/products' }
for (const [locale, path] of Object.entries(paths)) {
  test(locale + ' publishes crawlable product cards with matching structured data', async () => {
    const file = new URL('../.next/server/app/' + locale + '/products.html', import.meta.url)
    const html = await readFile(file, 'utf8')
    const canonical = origin + path
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '"'))
    assert.match(html, /<meta name="robots" content="index, follow"/)
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
    assert.deepEqual(Object.fromEntries(alternates.map(([, code, href]) => [code, new URL(href).pathname])), {
      ...paths,
      'x-default': paths.fa,
    })
    const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)
    const graph = JSON.parse(json[1])['@graph']
    const page = graph.find((item) => item['@type'] === 'CollectionPage')
    assert.equal(page.url, canonical)
    assert.equal(page.inLanguage, locale)
    const trail = graph.find((item) => item['@id'] === page.breadcrumb['@id'])
    assert.equal(trail.itemListElement.at(-1).item, canonical)

    const grid = html.split('id="games"')[1].split('</section>')[0]
    const cards = [...grid.matchAll(/<article\b.*?<\/article>/gs)]
    assert.equal(cards.length, 11)
    const links = cards.map(([card]) => card.match(/<a href="([^"]+)"/)?.[1]).filter(Boolean)
    assert.equal(new Set(links).size, links.length)
    assert.ok(links.every((link) => link.startsWith(path + '/')))
    assert.equal(page.mainEntity.numberOfItems, links.length)
    assert.deepEqual(page.mainEntity.itemListElement.map((item) => item.url), links.map((link) => origin + link))
    assert.ok(html.includes('href="/funtec-products.pdf"'))
    assert.ok(html.includes('id="guide"'))
    if (locale === 'fa') {
      const questions = graph.find((item) => item['@type'] === 'FAQPage').mainEntity
      assert.equal(questions.length, 6)
      assert.equal(html.match(/<details name="questions"/g)?.length, questions.length)
      for (const question of questions) assert.ok(html.includes('<summary>' + question.name))
    }
  })
}
