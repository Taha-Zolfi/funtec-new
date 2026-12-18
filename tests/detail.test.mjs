// Set DETAIL_ORIGIN to a running build to include the on-demand detail pages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'

const origin = process.env.DETAIL_ORIGIN
const normalize = (text) =>
  text
    .replace(/<!--.*?-->/g, '')
    .replaceAll('&amp;', '&')
    .replaceAll('&#x27;', "'")
    .replaceAll('&quot;', '"')
    .replace(/\s/g, '')

for (const locale of ['fa', 'en', 'ar']) {
  test(
    locale + ' product pages render links and accurate structured data without JS',
    { skip: !origin },
    async () => {
      const file = new URL('../.next/server/app/' + locale + '/products.html', import.meta.url)
      const grid = (await readFile(file, 'utf8')).split('id="games"')[1].split('</section>')[0]
      const links = [...grid.matchAll(/<article\b[^>]*><a href="([^"]+)"/g)].map((match) => match[1])
      assert.equal(links.length, 11)
      const titles = new Set()
      for (const link of links) {
        const response = await fetch(new URL(link, origin))
        assert.equal(response.status, 200, link)
        const html = await response.text()
        const canonical = new URL(link, 'https://funtec.ir').href
        assert.equal(html.match(/<h1\b/g)?.length, 1, link)
        assert.equal(html.match(/<main\b|role="main"/g)?.length, 1, link)
        assert.ok(html.includes('id="related"'), link)
        const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)
        const sections = [...html.matchAll(/<section\b[^>]*data-block="[^"]+"[^>]*>/g)]
        assert.ok(sections.length >= 5, link)
        for (const [section] of sections) {
          const id = section.match(/\sid="([^"]+)"/)?.[1]
          assert.ok(id && ids.filter((value) => value === id).length === 1, link + ' ' + id)
        }
        for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
          assert.ok(ids.includes(target), link + ' missing #' + target)
        }
        titles.add(html.match(/<title>(.*?)<\/title>/s)[1])
        assert.equal(html.match(/rel="canonical" href="([^"]+)"/)[1], canonical, link)
        const data = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)].flatMap(
          ([, raw]) => {
            const json = JSON.parse(raw)
            return json['@graph'] || [json]
          },
        )
        const get = (type) => {
          const matches = data.filter((node) => node['@type'] === type)
          assert.equal(matches.length, 1, link + ' ' + type)
          return matches[0]
        }
        assert.equal(get('Product').url, canonical)
        assert.equal(get('WebPage').inLanguage, locale)
        assert.equal(get('BreadcrumbList').itemListElement.at(-1).item, canonical)
        const answers = normalize(
          html
            .split('id="faq"')[1]
            .split('</section>')[0]
            .replace(/<script.*?<\/script>/gs, ''),
        )
        for (const item of get('FAQPage').mainEntity) {
          assert.ok(answers.includes(normalize(item.name)), link)
          assert.ok(answers.includes(normalize(item.acceptedAnswer.text)), link)
        }
      }
      assert.equal(titles.size, links.length)
    },
  )
}
