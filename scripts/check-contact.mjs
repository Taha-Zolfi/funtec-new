// Use the same probe for direct Next, a staging reverse proxy or production.
// Local example: node scripts/check-contact.mjs http://127.0.0.1:3322
// For staging with DNS overridden locally, set CONTACT_ORIGIN_IP to the staging IP.
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { siteUrl } from '../src/lib/utils.js'

const upstream = process.argv[2]
const ip = process.env.CONTACT_ORIGIN_IP
const query = '?utm_source=contact&q=' + encodeURIComponent('قیمت') + '&key=a%2Bb&key=2'
const results = []
function probe(host, path) {
  const args = ['-sS', '--max-time', '25', '--dump-header', '-']
  if (upstream) args.push('-H', 'Host: ' + host, '-H', 'X-Forwarded-Proto: https')
  if (ip) args.push('--resolve', host + ':443:' + ip, '--noproxy', host)
  const raw = execFileSync('curl', [...args, (upstream || 'https://' + host) + path],
    { encoding: 'utf8', maxBuffer: 2000000 }).replaceAll('\r\n', '\n')
  const parts = raw.split(/\n\n(?=HTTP\/)/)
  const response = parts.at(-1)
  const split = response.indexOf('\n\n')
  const head = response.slice(0, split)
  return {
    code: Number(head.split(' ')[1]),
    location: head.match(/^location: (.+)$/im)?.[1],
    body: response.slice(split + 2),
  }
}

const edge = !upstream || process.argv.includes('--edge')
for (const suffix of ['', query]) {
  for (const [prefix, locale] of [['', 'fa'], ['/en', 'en'], ['/ar', 'ar']]) {
    const target = prefix + '/Contact'
    const aliases = prefix ? [prefix + '/contact'] : ['/fa/Contact', '/fa/contact', '/contact']
    for (const host of ['funtec.ir', 'www.funtec.ir']) {
      for (const path of [target, ...aliases]) {
        const url = 'https://' + host + path + suffix
        const direct = host === 'funtec.ir' && [target, '/contact', '/fa/Contact'].includes(path)
        const edgeRedirect = edge && /^\/(fa|en|ar)\/contact$/.test(path)
        try {
          const { code, location, body } = probe(host, path + suffix)
          console.log(code, url, location || '')
          // All redirect destinations are also tested directly, including www/Contact.
          if (direct) {
            assert.equal(code, 200)
            assert.equal(location, undefined)
            assert.ok(body.includes('<html lang="' + locale + '"'))
            assert.ok(body.includes('rel="canonical" href="' + siteUrl + target + '"'))
            assert.ok(body.includes('property="og:url" content="' + siteUrl + target + '"'))
            assert.ok(body.includes('href="tel:'))
            assert.equal(/name="robots" content="noindex/.test(body), locale !== 'fa')
          } else {
            assert.ok([301, 308].includes(code))
            const to = new URL(location, url).href
            assert.notEqual(to, url)
            if (edgeRedirect) {
              assert.ok([siteUrl + target, siteUrl + '/Contact', 'https://' + host + '/Contact']
                .some(destination => to === destination + suffix))
            } else assert.equal(to, siteUrl + target + suffix)
          }
        } catch (error) {
          results.push([url, error.message])
        }
      }
    }
  }
}
assert.deepEqual(results, [])
console.log('All 32 contact requests passed, including the final pages.')
