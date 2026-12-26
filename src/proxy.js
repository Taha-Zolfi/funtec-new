import { NextResponse } from 'next/server'
import { jwtVerify } from 'jose'
import { HARDCODED_NEWS_SLUGS } from './lib/staticContent'
import { getUrl, siteUrl } from './lib/utils'

export const config = {
  matcher: ['/((?!api/|_next/|admin/).*)'],
}

export async function proxy(req) {
  const { pathname } = req.nextUrl
  const prefix = pathname.match(/^\/(fa|en|ar)(?=\/|$)/)?.[1]
  let locale = prefix || 'fa'
  const path = (prefix ? pathname.slice(3) : pathname).replace(/\/+$/, '') || '/'
  const article = path.match(/^\/news\/([^/]+)$/)
  if (article) {
    try {
      if (HARDCODED_NEWS_SLUGS.includes(decodeURIComponent(article[1]))) locale = 'fa'
    } catch {
      return new NextResponse(null, { status: 400 })
    }
  }

  // Resolve host, legacy aliases and locale together, retaining the original search.
  const www = req.headers.get('host')?.split(':')[0].toLowerCase() === 'www.funtec.ir'
  const target = req.nextUrl.clone()
  target.pathname = getUrl(locale, path)
  // The host can pass public /contact to Next as /fa/Contact. Sending it back
  // to a public alias caused a redirect loop. Serve both as canonical /Contact.
  const contactAlias = pathname === '/fa/Contact' || pathname === '/contact'
  if (www || (!contactAlias && target.pathname !== pathname)) {
    if (www) return NextResponse.redirect(siteUrl + target.pathname + target.search, 308)
    return NextResponse.redirect(target, 308)
  }
  if (/^\/(admin|api)$/.test(path) || (/\.[^/]+$/.test(path) && !article && !path.startsWith('/products/'))) {
    return NextResponse.next()
  }

  if (/^\/services(?:\/|$)/.test(path)) {
    const token = req.cookies.get('session_token')?.value
    const login = new URL(getUrl(locale, '/login'), req.url)
    if (!token) return NextResponse.redirect(login)
    try {
      if (!process.env.JWT_SECRET) throw new Error('Missing JWT secret')
      await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET))
    } catch (error) {
      login.searchParams.set('error_reason', error.code || 'verification_failed')
      const response = NextResponse.redirect(login)
      response.cookies.delete('session_token')
      return response
    }
  }

  const response = NextResponse.next()
  if (locale !== 'fa' || /^\/(login|services|club|home2|about-home|vip-services)(\/|$)/.test(path)) {
    response.headers.set('X-Robots-Tag', 'noindex, follow')
  }
  return response
}
