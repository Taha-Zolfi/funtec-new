import { getProductsWithSlugs, getNewsWithSlugs } from '@/lib/data';

const siteUrl = 'https://funtec.ir';
// The locale layout keeps untranslated versions out of search results.
const locales = ['fa'];
const defaultLocale = 'fa';
const legacyBasketballSlugs = new Set(['فلای-بال', 'فلاي-بال', 'fall-ball', 'fly-ball']);
const basketballSlug = 'بسکتبال-شهربازی';

export const dynamic = 'force-dynamic';

function getLocalizedUrl(path, locale) {
  if (locale === defaultLocale) {
    return `${siteUrl}${path ? `/${path}` : ''}`;
  }
  return `${siteUrl}/${locale}${path ? `/${path}` : ''}`;
}

export default async function sitemap() {
  const staticPages = [
    { path: '', priority: 1.0 },
    { path: 'products', priority: 1.0 },
    { path: 'news', priority: 1.0 },
    { path: 'about', priority: 0.8 },
    { path: 'contact', priority: 0.8 },
    { path: 'catalogue', priority: 0.7 },
  ];

  const staticUrls = [];
  staticPages.forEach((page) => {
    locales.forEach((locale) => {
      staticUrls.push({
        url: getLocalizedUrl(page.path, locale),
        changeFrequency: 'daily',
        priority: page.priority,
      });
    });
  });

  const featuredProductSlugs = ['لیزر-تگ', 'لیزر-ماز', 'آتش-نشان', 'حریم-وحشت', 'سینما-وحشت', 'خانه-کودک', 'اتاق-فرار', 'تیراندازی-چهار-نفره', 'فان-تاچ', 'بسکتبال-شهربازی', 'بیل-مکانیکی'];
  const featuredProductUrls = [];
  featuredProductSlugs.forEach((slug) => {
    locales.forEach((locale) => {
      featuredProductUrls.push({
        url: getLocalizedUrl(`products/${slug}`, locale),
        changeFrequency: 'daily',
        priority: 1.0,
      });
    });
  });

  let productUrls = [];
  let newsUrls = [];

  try {
    const products = process.env.DATABASE_URL ? await getProductsWithSlugs() : [];
    products.forEach((product) => {
      let lastModified;
      if (product.created_at && !isNaN(new Date(product.created_at))) {
        lastModified = new Date(product.created_at);
      }
      const productSlug = product.slug || product.id;
      const slug = legacyBasketballSlugs.has(productSlug) ? basketballSlug : productSlug;
      locales.forEach((locale) => {
        productUrls.push({
          url: getLocalizedUrl(`products/${slug}`, locale),
          lastModified,
          changeFrequency: 'daily',
          priority: 1.0,
        });
      });
    });
  } catch (e) {
    console.error('sitemap: could not fetch products', e.message);
  }

  try {
    const newsItems = await getNewsWithSlugs();
    newsItems.forEach((news) => {
      let lastModified;
      if (news.created_at && !isNaN(new Date(news.created_at))) {
        lastModified = new Date(news.created_at);
      }
      const slug = news.slug || news.id;
      locales.forEach((locale) => {
        newsUrls.push({
          url: getLocalizedUrl(`news/${slug}`, locale),
          lastModified,
          changeFrequency: 'daily',
          priority: 0.9,
        });
      });
    });
  } catch (e) {
    console.error('sitemap: could not fetch news', e.message);
  }

  const allUrls = [...staticUrls, ...featuredProductUrls, ...productUrls, ...newsUrls];
  allUrls.sort((a, b) => (b.priority || 0) - (a.priority || 0));

  const uniqueUrls = Array.from(
    new Map(allUrls.map((item) => [item.url, item])).values()
  );

  return uniqueUrls;
}
