// Run after npm run build with node --test tests/landing.test.mjs.
// Check the actual HTML that a crawler receives before JavaScript runs.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const origin = 'https://funtec.ir'
const paths = { fa: '/', en: '/en', ar: '/ar' }
const built = name => readFile(new URL('../.next/server/app/' + name, import.meta.url), 'utf8')

for (const [locale, path] of Object.entries(paths)) {
  test(`${locale} publishes a localized, indexable landing page`, async () => {
    const html = await built(locale + '.html')
    const canonical = new URL(path, origin).href
    assert.ok(html.includes(`<html lang="${locale}" dir="${locale === 'en' ? 'ltr' : 'rtl'}"`))
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.match(html, /<meta name="robots" content="index, follow"/)
    assert.doesNotMatch(html, /YOUR_GOOGLE_VERIFICATION_CODE|search_term_string/)
    assert.equal(new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]).href, canonical)
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
    assert.deepEqual(Object.fromEntries(alternates.map(([, code, href]) => [code, new URL(href).pathname])),
      { ...paths, 'x-default': '/' })

    const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)
    const graph = JSON.parse(json[1])['@graph']
    const page = graph.find(node => node['@type'] === 'WebPage')
    assert.equal(page.inLanguage, locale)
    assert.equal(page.url, canonical)
    assert.ok(html.includes(`<title>${page.name}</title>`))
    const products = graph.find(node => node['@id'] === page.mainEntity['@id']).itemListElement
    assert.ok(products.length > 0)
    for (const product of products) {
      assert.ok(html.includes(`href="${product.url.slice(origin.length)}"`), product.name)
    }
    const faq = graph.find(node => node['@type'] === 'FAQPage')
    for (const question of faq.mainEntity) {
      assert.ok(html.includes('<summary>' + question.name))
      assert.ok(html.includes('<p>' + question.acceptedAnswer.text + '</p>'))
    }
  })
}

test('robots allows rendering resources and points to the sitemap', async () => {
  const robots = await built('robots.txt.body')
  assert.doesNotMatch(robots, /Disallow: \/_next/)
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
})
