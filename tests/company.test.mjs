// Run after npm run build to check what visitors and crawlers receive without JavaScript.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')
const pages = { about: 'AboutPage', Contact: 'ContactPage' }

for (const locale of ['fa', 'en', 'ar']) {
  for (const [route, type] of Object.entries(pages)) {
    test(`${locale} ${route} renders localized content and consistent search metadata`, async () => {
      const html = await read(`.next/server/app/${locale}/${route}.html`)
      const path = (locale === 'fa' ? '' : '/' + locale) + '/' + route
      const canonical = 'https://funtec.ir' + path
      assert.equal(html.match(/<main\b/g)?.length, 1)
      assert.equal(html.match(/<h1\b/g)?.length, 1)
      const main = html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1]
      assert.match(main, /<h1\b/)
      const menu = html.match(/<nav\b[^>]*id="primary"[^>]*>(.*?)<\/nav>/s)[1]
      const active = menu.match(/<a\b[^>]*aria-current="page"[^>]*>/)?.[0]
      assert.ok(active?.includes(`href="${path}"`), path)

      assert.equal(html.match(/rel="canonical" href="([^"]+)"/)?.[1], canonical)
      const robots = html.match(/name="robots" content="([^"]+)"/)[1].split(/,\s*/)
      assert.ok(robots.includes(locale === 'fa' ? 'index' : 'noindex'))
      assert.ok(robots.includes('follow'))
      assert.match(html, /name="description" content="[^"]+"/)
      assert.equal(html.match(/property="og:url" content="([^"]+)"/)?.[1], canonical)
      assert.match(html, /property="og:image" content="https:\/\/[^"]+"/)
      assert.match(html, /name="twitter:image" content="https:\/\/[^"]+"/)

      const graph = [
        ...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.+?)<\/script>/gs),
      ].flatMap(([, json]) => JSON.parse(json)['@graph'] || [])
      const find = (name) => graph.find((item) => item['@type'] === name)
      assert.equal(find(type)?.url, canonical)
      assert.equal(find(type).inLanguage, locale)
      assert.ok(find('Organization'))
      assert.equal(find('BreadcrumbList')?.itemListElement.at(-1).item, canonical)

      if (route === 'Contact') {
        const contact = JSON.parse(await read(`src/locales/${locale}/contact.json`))
        for (const { phones } of contact.departments) {
          for (const phone of phones) {
            const number = phone.replace(/[\s-]/g, '').replace(/^0/, '+98')
            assert.ok(main.includes(`href="tel:${number}"`), phone)
          }
        }
        for (const { text } of contact.addresses) assert.ok(main.includes(text), text)
        for (const { href } of contact.socialLinks) assert.ok(main.includes(`href="${href}"`), href)
      }
    })
  }
}
