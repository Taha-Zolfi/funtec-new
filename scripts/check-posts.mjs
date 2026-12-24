// Run with node scripts/check-posts.mjs [port] against a local production build.
// Inspect the response as delivered, with no browser scripts running.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { prepareStory } from '../src/app/[locale]/news/cms.js'

const base = 'http://127.0.0.1:' + (process.argv[2] || 3000)
const site = 'https://funtec.ir'

async function get(path, status = 200) {
  const response = await fetch(base + path, { redirect: 'manual', headers: { 'User-Agent': 'Googlebot' } })
  assert.equal(response.status, status, decodeURI(path))
  return response
}

test('editor HTML preserves content and tables, drops active content and creates stable section links', () => {
  const { html, toc } = prepareStory(
    '<p>&nbsp;</p><h1>Title</h1><h2><strong>Planning</strong></h2>' +
      '<p style="display:none">Body</p><table><tr><th>Plan</th></tr></table><h2>Planning</h2>' +
      '<img src="/photo.jpg" onerror="bad()"><script>bad()</script>',
    'Title',
  )
  assert.doesNotMatch(html, /<h1|style=|bad\(\)|<script/)
  assert.match(html, /<p>Body<\/p>/)
  assert.match(html, /<table>/)
  assert.match(html, /src="\/photo.jpg"/)
  assert.deepEqual(
    toc.map((item) => item.title),
    ['Planning', 'Planning'],
  )
  assert.deepEqual(
    toc.map((item) => item.id),
    ['heading-0', 'heading-1'],
  )
})

test('the archive, sitemap, metadata, headings and article schema agree', async () => {
  const archive = await (await get('/blog')).text()
  const map = await (await get('/sitemap.xml')).text()
  const links = [...archive.matchAll(/<article\b[^>]*><a href="([^"]+)"/g)].map((match) => match[1])
  assert.ok(links.length >= 13)
  for (const link of links) {
    const source = await (await get(link)).text()
    const url = site + link
    assert.ok(map.includes('<loc>' + url + '</loc>'))
    assert.equal(source.match(/<h1[> ]/g)?.length, 1)
    assert.equal(source.match(/<article[> ]/g)?.length, 1)
    assert.ok(source.includes('<link rel="canonical" href="' + url + '"'))
    assert.ok(source.includes('<meta property="og:url" content="' + url + '"'))
    assert.ok(source.includes('<meta property="og:type" content="article"'))
    assert.ok(source.includes('<meta name="twitter:card" content="summary_large_image"'))
    assert.ok(source.includes('<meta name="robots" content="index, follow"'))
    const scripts = [...source.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    const graph = scripts.flatMap((match) => JSON.parse(match[1])['@graph'] || [])
    const post = graph.find((node) => node['@type'] === 'BlogPosting')
    assert.equal(post.mainEntityOfPage, url)
    assert.equal(post.inLanguage, 'fa')
    assert.ok(post.headline && post.description && post.image.length)
    const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList')
    assert.deepEqual(
      crumbs.itemListElement.map((item) => item.item),
      [site + '/', site + '/blog', url],
    )
    for (const [, id] of source.matchAll(/href="#([^"]+)"/g)) assert.ok(source.includes('id="' + id + '"'), id)
    if (link.endsWith(encodeURIComponent('سود-لیزرتگ-تجهیزات'))) {
      assert.equal(post.datePublished, '2024-05-15')
      assert.equal(post.dateModified, undefined)
      assert.ok(source.includes('id="calculator"'))
      assert.ok(source.includes('id="faq"'))
      assert.ok(graph.find((node) => node['@type'] === 'FAQPage').mainEntity.length > 0)
      for (const language of ['ar', 'en']) {
        const response = await get('/' + language + link, 308)
        assert.equal(new URL(response.headers.get('location'), base).pathname, link)
      }
    }
  }
})

test('stored links preserve fragments, queries, external hosts and telephone CTAs', () => {
  const { html } = prepareStory(
    '<a href="/fa/news/article?source=blog#prices">guide</a>' +
    '<a href="https://www.funtec.ir/fa/Contact">sales</a>' +
    '<a href="https://other.example/fa/article">external</a>' +
    '<a href="tel:+989191771727">call</a>',
    'Links',
  )
  assert.ok(html.includes('href="/news/article?source=blog#prices"'))
  assert.ok(html.includes('href="/contact"'))
  assert.ok(html.includes('href="https://other.example/fa/article"'))
  assert.ok(html.includes('href="tel:+989191771727"'))
})
