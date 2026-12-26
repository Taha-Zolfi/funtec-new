// Run with DETAIL_ORIGIN set to the URL of a local production build.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { features } from '../src/app/[locale]/news/custom/features.js'
import { featureFor, featureSummary, usesOriginalBody } from '../src/app/[locale]/news/feature.js'
import { prepareStory } from '../src/app/[locale]/news/cms.js'

const origin = process.env.DETAIL_ORIGIN
const live = 'https://funtec.ir'
const requests = new Map()
async function read(path) {
  if (!requests.has(path)) {
    requests.set(
      path,
      fetch(new URL(path, origin), { headers: { 'User-Agent': 'Googlebot' } }).then(async (response) => {
        assert.equal(response.status, 200, path)
        return response.text()
      }),
    )
  }
  return requests.get(path)
}

test('features apply only to the two Persian slugs and respect editor changes', () => {
  assert.equal(featureFor('fa', 'other'), undefined)
  for (const entry of features) {
    assert.equal(featureFor('fa', entry.slug), entry)
    assert.ok(!featureFor('ar', entry.slug))
    const edited = { title: 'عنوان جدید', excerpt: 'خلاصه ویرایش شده', image: '/photo.jpg' }
    assert.deepEqual(featureSummary(entry, edited), edited)
    const story = prepareStory('<h2>متن جدید</h2><p>متن ویرایش شده</p>')
    assert.ok(!usesOriginalBody(entry, story))
    assert.ok(!usesOriginalBody(entry, prepareStory('<p>متن جدید</p>')))
  }
})

test(
  'both contact spellings serve the same canonical without redirect loops',
  { skip: !origin },
  async () => {
    for (const path of ['/contact', '/Contact', '/fa/Contact']) {
      assert.ok((await read(path)).includes('rel="canonical" href="https://funtec.ir/Contact"'))
    }
  },
)

for (const entry of features) {
  test(entry.kind + ' has crawlable sections and a consistent journal entry', { skip: !origin }, async () => {
    const path = '/news/' + encodeURIComponent(entry.slug)
    const [html, blog, sitemap] = await Promise.all([read(path), read('/blog'), read('/sitemap.xml')])
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.ok(blog.includes('href="' + path + '"'))
    assert.ok(blog.includes(entry.title))
    assert.equal(sitemap.split('<loc>' + live + path + '</loc>').length, 2)
    assert.ok(html.includes('rel="canonical" href="' + live + path + '"'))
    assert.ok(html.includes('property="og:url" content="' + live + path + '"'))
    assert.ok(html.includes('property="og:image" content="' + live + entry.image + '"'))
    assert.ok(html.includes('name="description" content="' + entry.excerpt + '"'))
    assert.ok(html.includes('name="robots" content="index, follow"'))
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])['@graph']
    const post = graph.find((node) => node['@type'] === 'BlogPosting')
    assert.equal(post.headline, entry.title)
    assert.equal(post.datePublished, entry.published)
    assert.equal(post.url, live + path)
    assert.equal(post.description, entry.excerpt)
    assert.equal(
      graph.find((node) => node['@type'] === 'BreadcrumbList').itemListElement.at(-1).item,
      post.url,
    )
    const main = html.match(/<main\b.*?<\/main>/s)[0]
    for (const { id, title } of entry.sections) {
      assert.ok(main.includes('href="#' + id + '"'))
      assert.ok(main.includes('id="' + id + '"'))
      assert.ok(main.includes('<h2>' + title + '</h2>'))
      assert.ok(post.hasPart.some((part) => part.url === post.url + '#' + id))
    }
    assert.doesNotMatch(main, /\*\*|🎮|✅/)
    if (entry.kind === 'interview') assert.equal(main.match(/<blockquote>/g)?.length, 4)
    if (entry.kind === 'festival') assert.equal(main.match(/<dt>/g)?.length, 4)
  })
}
