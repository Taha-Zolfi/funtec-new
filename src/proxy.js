import { NextResponse } from 'next/server';
import * as jose from 'jose';
import { featureBySlug } from './app/[locale]/news/features/content';
import { HARDCODED_NEWS_SLUGS } from './lib/staticContent';

const fallbackLng = 'fa';
const supportedLngs = ['fa', 'en', 'ar'];

// Define a list of known static paths
const staticPaths = [
  '/about',
  '/products',
  '/services',
  '/vip-services',
  '/about-home',
  '/login',
  '/home'
];

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|admin|.*\\..*).*)'
  ],
};

export async function proxy(req) {
  const pathname = req.nextUrl.pathname;

  if (pathname === '/') {
    const target = req.nextUrl.clone();
    target.pathname = '/' + fallbackLng;
    return NextResponse.rewrite(target);
  }

  // Send an HTTP redirect before Next can start streaming the page. Only
  // the bundled guides are Persian-only. CMS posts can have translations.
  const article = pathname.match(/^\/(?:(en|ar)\/)?news\/([^/]+)$/)
  if (article) {
    let slug
    try { slug = decodeURIComponent(article[2]) } catch { return new NextResponse(null, { status: 400 }) }
    if (!article[1] || HARDCODED_NEWS_SLUGS.includes(slug) || featureBySlug.has(slug)) {
      const target = req.nextUrl.clone()
      target.pathname = '/fa/news/' + encodeURIComponent(slug)
      return NextResponse.redirect(target, 308)
    }
  }

  // Only the archive moved. Existing /news/<slug> articles stay at their
  // published URLs. Clone to preserve searches and campaign parameters.
  const archive = pathname.match(/^\/(?:(fa|en|ar)\/)?news$/)
  if (archive) {
    const target = req.nextUrl.clone()
    const language = archive[1]
    target.pathname = language && language !== 'fa' ? '/' + language + '/blog' : '/blog'
    return NextResponse.redirect(target, 308)
  }
  if (pathname === '/blog') {
    const target = req.nextUrl.clone()
    target.pathname = '/fa/blog'
    return NextResponse.rewrite(target)
  }

  const catalogue = pathname.match(/^\/(?:(fa|en|ar)\/)?product$/)
  if (catalogue) {
    const target = req.nextUrl.clone()
    const prefix = catalogue[1] && catalogue[1] !== 'fa' ? '/' + catalogue[1] : ''
    target.pathname = prefix + '/products'
    return NextResponse.redirect(target, 308)
  }

  // Keep the published lowercase contact URLs on case-sensitive servers.
  const contact = pathname.match(/^\/(?:(fa|en|ar)\/)?contact$/);
  if (contact) {
    const target = req.nextUrl.clone();
    target.pathname = `/${contact[1] || fallbackLng}/Contact`;
    return NextResponse.rewrite(target);
  }

  // 1. Check if the path already has a locale
  const pathnameHasLocale = supportedLngs.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // If it has a locale, let's check for protected routes and then continue
  if (pathnameHasLocale) {
    const locale = pathname.split('/')[1];
    const loginUrl = new URL(`/${locale}/login`, req.url);

    const isProtectedRoute = pathname.startsWith(`/${locale}/services`);

    if (!isProtectedRoute) {
      return NextResponse.next();
    }

    const sessionToken = req.cookies.get('session_token')?.value;
    if (!sessionToken) {
      return NextResponse.redirect(loginUrl);
    }

    try {
      const secret = process.env.JWT_SECRET;
      if (!secret) throw new Error('JWT_SECRET is not set');

      const secretKey = new TextEncoder().encode(secret);
      await jose.jwtVerify(sessionToken, secretKey);

      return NextResponse.next();
    } catch (error) {
      const reason = error.code || 'verification_failed';
      loginUrl.searchParams.set('error_reason', reason);

      const redirectResponse = NextResponse.redirect(loginUrl);
      redirectResponse.cookies.delete('session_token');
      return redirectResponse;
    }
  }

  // 2. If no locale, check if the path is a known static path that needs redirection
  const pathnameIsStatic = staticPaths.includes(pathname);

  if (pathnameIsStatic) {
    // [CHANGE] Use rewrite instead of redirect for default locale
    const newUrl = new URL(`/${fallbackLng}${pathname}`, req.url);
    return NextResponse.rewrite(newUrl);
  }

  // 3. Check for dynamic routes like /homechooser/...
  if (pathname.startsWith('/homechooser/')) {
    const newUrl = new URL(`/${fallbackLng}${pathname}`, req.url);
    return NextResponse.rewrite(newUrl);
  }

  // 4. Handle other paths that might be dynamic product/news slugs without locale
  // If it doesn't have a locale and isn't a static file, try to rewrite to /fa/...
  if (!pathname.startsWith('/api') && !pathname.startsWith('/_next') && !pathname.includes('.')) {
    const newUrl = new URL(`/${fallbackLng}${pathname}`, req.url);
    return NextResponse.rewrite(newUrl);
  }
}