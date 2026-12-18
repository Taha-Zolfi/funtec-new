// Run after npm run build with node --test tests/landing.test.mjs.
// Check the actual HTML that a crawler receives before JavaScript runs.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const escape = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll("'", '&#x27;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
const translations = async (locale, file) =>
  JSON.parse(await readFile(new URL('../src/locales/' + locale + '/' + file + '.json', import.meta.url), 'utf8'))
const origin = 'https://funtec.ir'
const paths = { fa: '/', en: '/en', ar: '/ar' }
const built = (name) => readFile(new URL('../.next/server/app/' + name, import.meta.url), 'utf8')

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
    assert.deepEqual(Object.fromEntries(alternates.map(([, code, href]) => [code, new URL(href).pathname])), {
      ...paths,
      'x-default': '/',
    })

    const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)
    const graph = JSON.parse(json[1])['@graph']
    const page = graph.find((node) => node['@type'] === 'WebPage')
    assert.equal(page.inLanguage, locale)
    assert.equal(page.url, canonical)
    assert.equal(page.image, origin + '/images/landing/share-' + locale + '.jpg')
    assert.ok(html.includes('<meta property="og:image" content="' + page.image + '"'))
    assert.ok(html.includes('<meta name="twitter:image" content="' + page.image + '"'))
    assert.ok(html.includes(`<title>${page.name}</title>`))
    const products = graph.find((node) => node['@id'] === page.mainEntity['@id']).itemListElement
    assert.equal(products.length, 11)
    for (const product of products) {
      assert.ok(html.includes(`href="${product.url.slice(origin.length)}"`), product.name)
    }
    const header = html.match(/<header\b.*?<\/header>/s)[0]
    const menu = header.match(/<nav\b.*?<\/nav>/s)[0]
    assert.equal(menu.match(/data-art=/g).length, 4)
    for (const slug of ['لیزر-تگ', 'لیزر-ماز', 'بسکتبال-شهربازی', 'حریم-وحشت']) {
      const prefix = locale === 'fa' ? '' : path
      assert.ok(menu.includes('href="' + prefix + '/products/' + slug + '"'), slug)
    }
    assert.ok(menu.includes('href="/funtec-products.pdf"'))
    assert.equal(header.match(/hrefLang=/gi).length, 3)
    const faq = graph.find((node) => node['@type'] === 'FAQPage')
    const home = await translations(locale, 'home')
    assert.equal(faq.mainEntity.length, home.faqs.length + 5)
    const film = graph.find((node) => node['@type'] === 'VideoObject')
    assert.equal(film.contentUrl, origin + '/lazertagvid.mp4')
    assert.equal(graph.find((node) => node['@type'] === 'HowTo').step.length, 4)
    for (const question of faq.mainEntity) {
      assert.ok(html.includes('<summary>' + escape(question.name)))
      assert.ok(html.includes('<p>' + escape(question.acceptedAnswer.text) + '</p>'))
    }
  })

  test(`${locale} prioritizes the first scene and keeps responsive photos in the HTML`, async () => {
    const html = await built(locale + '.html')
    const [hero] = html.split('<main id="main">')[1].split('<section id="news"')
    const artwork = [...hero.matchAll(/<img [^>]*src="(\/images\/landing\/general-[^"]+)"[^>]*>/g)]
    assert.equal(artwork.length, 4)
    for (const [img, src] of artwork) {
      assert.match(img, /fetchpriority="high"/i)
      assert.doesNotMatch(img, /loading="lazy"/)
      assert.ok(html.includes('rel="preload" as="image" href="' + src + '"'))
    }
    const products = html.split('<section id="products"')[1].split('</section>')[0]
    assert.match(products, /srcset="\/_next\/image/i)
    assert.ok(products.includes('data:image/svg+xml'))
    assert.ok(products.includes('data:image/webp'))
  })

  test(`${locale} retains the complete FunTec homepage in the server HTML`, async () => {
    const home = await translations(locale, 'home')
    const contact = await translations(locale, 'contact')
    const html = (await built(locale + '.html')).split('<main id="main">')[1].split('</main>')[0]
    const sectionIds = ['news', 'about', 'products', 'video', 'faq', 'guide', 'contact']
    const sections = html.split(/<section (?:[^>]*? )?id="(?:news|about|products|video|faq|guide|contact)"/)
    const [hero, news, about, products, video, faq, guide, directory] = sections
    assert.deepEqual(
      [...html.matchAll(/<section [^>]*?id="([^"]+)"/g)].map((m) => m[1]),
      sectionIds,
    )
    assert.equal(hero.match(/<h[12]\b/g).length, 7)
    assert.equal(hero.match(/src="\/images\/landing\/general-/g).length, 4)
    assert.equal(news.match(/<article\b/g).length, 5)
    assert.equal(about.match(/<article\b/g).length, 3)
    assert.equal(about.match(/<h3\b/g).length, 5)
    assert.equal(products.match(/<article\b/g).length, 4)
    assert.equal(products.match(/<li>/g).length, 16)
    for (const product of Object.values(home.productsSection.mainProducts)) {
      assert.ok(products.includes(escape(product.description)), product.title)
    }
    assert.ok(video.includes('src="/lazertagvid.mp4"'))
    assert.equal(video.match(/<li>/g).length, 3)
    assert.equal(video.match(/<dt>/g).length, 4)
    assert.equal(faq.match(/<details open=""/g).length, home.faqs.length)
    for (const { question, answer } of home.faqs) {
      assert.ok(faq.includes(escape(question)) && faq.includes(escape(answer)), question)
    }
    function checkGuide(value) {
      if (typeof value === 'string') assert.ok(guide.includes(escape(value)), value)
      else Object.values(value).forEach(checkGuide)
    }
    const { faq: investorQuestions, ...investmentGuide } = home.seoSection
    checkGuide(investmentGuide)
    assert.ok(!guide.includes(escape(investorQuestions.title)))
    assert.equal(guide.match(/<details\b/g)?.length ?? 0, 0)
    assert.equal(faq.match(/<details\b/g).length, home.faqs.length + 5)
    assert.ok(faq.includes('aria-controls="qa-list"'))
    assert.equal(guide.match(/<option /g).length, home.seoSection.roiTable.rows.length)
    assert.equal(guide.match(/type="range"/g).length, 2)
    assert.ok(guide.includes('<bdi>' + new Intl.NumberFormat(locale).format(150000 * 60 * 30) + '</bdi>'))
    assert.equal(guide.match(/aria-pressed=/g).length, 8)
    assert.equal(guide.match(/aria-pressed="true"/g).length, 1)
    assert.equal(guide.match(/<tbody>.*?<\/tbody>/s)[0].match(/<tr>/g).length, 4)
    for (const department of contact.departments) {
      for (const number of department.phones) {
        assert.ok(
          directory.includes('href="tel:' + number.replace(/[\s-]/g, '').replace(/^0/, '+98') + '"'),
          number,
        )
      }
    }
    for (const { text } of contact.addresses) assert.ok(directory.includes(escape(text)), text)
    for (const { href } of contact.socialLinks) assert.ok(directory.includes('href="' + href + '"'), href)
  })
}

test('robots allows rendering resources and points to the sitemap', async () => {
  const robots = await built('robots.txt.body')
  assert.doesNotMatch(robots, /Disallow: \/_next/)
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
})
