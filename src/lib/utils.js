export const siteUrl = 'https://funtec.ir'

const aliases = new Map([
  ['/news', '/blog'], ['/product', '/products'], ['/contact', '/Contact'],
])
const basketball = new Set(['فلای-بال', 'فلاي-بال', 'fall-ball', 'fly-ball'])

export const productSlug = slug => basketball.has(String(slug).toLowerCase()) ? 'بسکتبال-شهربازی' : slug

// Only public links go through this helper. Next's internal route still includes fa.
export function getUrl(locale, path = '/') {
  if (!path) path = '/'
  if (/^(?:https?:|tel:|mailto:|#)/i.test(path)) return publicLink(path)
  const [, raw, suffix] = path.match(/^([^?#]*)(.*)$/s)
  let route = raw.replace(/^\/fa(?=\/|$)/, '').replace(/\/+$/, '') || '/'
  if (!route.startsWith('/')) route = '/' + route
  route = route.replace(/^\/(en|ar)\/contact$/, '/$1/Contact')
  if (locale !== 'fa' && (route === '/' + locale || route.startsWith('/' + locale + '/'))) return route + suffix
  route = aliases.get(route) || route
  if (route.startsWith('/products/')) {
    try {
      const slug = decodeURIComponent(route.slice('/products/'.length))
      if (productSlug(slug) !== slug) route = '/products/' + productSlug(slug)
    } catch { /* Leave malformed CMS links unchanged. */ }
  }
  const prefix = locale === 'fa' ? '' : '/' + locale
  return (prefix && route === '/' ? prefix : prefix + route) + suffix
}

export const canonicalUrl = (locale, path) => new URL(siteUrl + getUrl(locale, path)).href
export const articlePath = (locale, slug) => getUrl(locale, '/news/' + encodeURIComponent(slug))

export function publicLink(href) {
  if (!href) return href
  const path = href.replace(/^https?:\/\/(?:www\.)?funtec\.ir(?=\/|$)/i, '')
  return path === '' ? '/' : /^\/(?!\/)/.test(path) ? getUrl('fa', path) : href
}
