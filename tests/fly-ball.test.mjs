import { test } from 'node:test'
import assert from 'node:assert/strict'

const origin = process.env.DETAIL_ORIGIN
const slug = '/products/' + encodeURIComponent('بسکتبال-شهربازی')
test(
  'Fly Ball publishes its buyer guide, photos and accurate metadata in the initial response',
  { skip: !origin },
  async () => {
    const page = await fetch(new URL(slug, origin))
    assert.equal(page.status, 200)
    const html = await page.text()
    const main = html.match(/<main\b.*?<\/main>/s)[0]
    assert.match(main, /<h1>دستگاه بسکتبال شهربازی .*فلای‌بال.*<\/h1>/)
    assert.match(html, /name="robots" content="index, follow"/)
    assert.match(main, /href="#price"/)
    assert.match(main, /href="#gallery"/)
    assert.equal(main.match(/role="tabpanel"/g)?.length, 4)
    assert.ok(main.includes('هزینه بارگیری'))
    assert.ok(main.includes('تحمل کف'))
    const graph = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)].flatMap(
      ([, raw]) => JSON.parse(raw)['@graph'] || [],
    )
    const product = graph.find((node) => node['@type'] === 'Product')
    assert.equal(product.model, 'Fly Ball')
    assert.equal(product.url, 'https://funtec.ir' + slug)
    assert.equal(product.image.length, 4)
    for (const image of product.image) assert.ok(main.includes('src="' + new URL(image).pathname + '"'))
    const guide = main.match(/href="(\/guides\/[^"]+\.pdf)"/)[1]
    const pdf = await fetch(new URL(guide, origin))
    assert.equal(pdf.status, 200)
    assert.match(pdf.headers.get('content-type'), /application\/pdf/)
    assert.equal(
      Buffer.from(await pdf.arrayBuffer())
        .subarray(0, 5)
        .toString(),
      '%PDF-',
    )
  },
)
