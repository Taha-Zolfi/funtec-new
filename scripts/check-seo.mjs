// Run against a local release with node scripts/check-seo.mjs [port].
import assert from 'node:assert/strict'
import { get } from 'node:http'
import { siteUrl, publicLink } from '../src/lib/utils.js'

const base = 'http://127.0.0.1:' + (process.argv[2] || 3000)
const query = '?utm_source=test&q=' + encodeURIComponent('قیمت') + '&key=a%2Bb&key=2'

async function read(path) {
  const res = await fetch(base + path, { redirect: 'manual' })
  assert.equal(res.status, 200, path)
  return [await res.text(), res.headers.get('x-robots-tag') || '']
}

async function redirect(path, destination, www = false) {
  const headers = www ? { host: 'www.funtec.ir' } : {}
  const response = await new Promise((resolve, reject) =>
    get(base + path + query, { headers }, resolve).on('error', reject),
  )
  response.resume()
  assert.equal(response.statusCode, 308, path)
  const origin = www ? siteUrl : base
  assert.equal(new URL(response.headers.location, base).href, origin + destination + query, path)
}

assert.equal(publicLink('https://www.funtec.ir/fa/contact?q=1#map'), '/Contact?q=1#map')
assert.equal(publicLink('https://example.org/fa/about'), 'https://example.org/fa/about')
const [robots] = await read('/robots.txt')
assert.doesNotMatch(robots, /Disallow: \/(?:fa|ar|en|login|news|products|blog)/)
const [map] = await read('/sitemap.xml')
const paths = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, href]) => {
  const url = new URL(href)
  assert.equal(href, siteUrl + url.pathname)
  assert.doesNotMatch(url.pathname, /^\/(?:fa|ar|en|admin|login|services|club)(?:\/|$)/)
  return url.pathname
})
assert.equal(new Set(paths.map(decodeURIComponent)).size, paths.length)
assert.ok(paths.includes('/') && paths.includes('/blog') && paths.includes('/catalogue'))
assert.ok(paths.some(path => path.startsWith('/news/')))
assert.ok(paths.includes('/products/' + encodeURIComponent('لیزر-تگ')))
let schemas = 0
for (const path of paths) {
  const [html, header] = await read(path)
  assert.doesNotMatch(header + html, /noindex|<link rel="alternate" hreflang=|<a [^>]*href="(?:https?:\/\/(?:www\.)?funtec\.ir)?\/fa[/"?#]/i, path)
  const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)]
  assert.equal(canonical.length, 1, path)
  assert.equal(new URL(canonical[0][1]).href, siteUrl + path)
  const og = html.match(/<meta property="og:url" content="([^"]+)"/)
  assert.equal(new URL(og[1]).href, siteUrl + path)
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)) {
    JSON.parse(json)
    assert.doesNotMatch(json, /funtec\.ir\/fa(?:\/|")/)
    schemas++
  }
  const old = path === '/' ? '/fa' : '/fa' + path
  if (path === '/Contact') {
    const [alias] = await read(old + query)
    assert.ok(alias.includes('rel="canonical" href="' + siteUrl + path + '"'))
  } else await redirect(old, path)
  await redirect(old + '/', path, true)
  await redirect(path, path, true)
  if (path.startsWith('/news/')) continue
  for (const lang of ['en', 'ar']) {
    const translated = '/' + lang + (path === '/' ? '' : path)
    const [page, tag] = await read(translated)
    assert.match(tag, /noindex/)
    assert.match(page, /name="robots" content="noindex/)
    assert.doesNotMatch(page, /name="googlebot" content="index|<link rel="alternate" hreflang=/)
    assert.equal(new URL(page.match(/rel="canonical" href="([^"]+)"/)[1]).href, siteUrl + translated)
  }
}
for (const [from, to] of [['/fa/news','/blog'], ['/fa/Contact','/Contact'], ['/fa/product','/products'],
  ['/fa/products/fly-ball','/products/' + encodeURIComponent('بسکتبال-شهربازی')]]) {
  await redirect(from, to, true)
}
const [home] = await read('/')
assert.ok(home.includes('href="/Contact">استعلام قیمت کارخانه'))
assert.doesNotMatch(home, /لیست قیمت کارخانه/)
assert.ok(home.includes('/news/لیست-قیمت-تجهیزات-شهربازی-1405#prices'))
const [laser] = await read('/products/' + encodeURIComponent('لیزر-تگ'))
assert.match(laser, /خرید تجهیزات لیزرتگ/)
assert.ok(laser.includes('/news/لیست-قیمت-تجهیزات-شهربازی-1405#prices'))
console.log(paths.length, 'canonical pages,', schemas, 'JSON-LD blocks verified')
