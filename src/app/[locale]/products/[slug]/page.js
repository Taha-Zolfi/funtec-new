// مسیر: src/app/[locale]/products/[id]/page.js

import { permanentRedirect, notFound } from 'next/navigation';
import initTranslations from '../../../i18n';
import TranslationsProvider from '../../../components/TranslationsProvider';
import ProductDetail from '../ProductDetail';
import Navbar2 from '../../home2/Navbar2';
import ProductPageShell from '@/app/admin/components/ProductPageShell';
import { getProductData, getProductsWithSlugs } from '@/lib/data';
import { siteUrl, getUrl } from '@/lib/utils';
import { getDb } from '@/lib/db';

async function getHeroSlides(pageSlug, locale) {
  if (!process.env.DATABASE_URL) return [];
  try {
    const db = await getDb()
    const query = `
      SELECT 
        hs.id, hs.page_slug, hs.image, hs.image_mobile, hs.logo, hs.sort_order, hs.is_active, hs.created_at,
        hs.primary_button_style, hs.secondary_button_style,
        hs.primary_button_color, hs.secondary_button_color,
        hst.title, hst.subtitle,
        hst.primary_button_text, hst.primary_button_link,
        hst.secondary_button_text, hst.secondary_button_link,
        hst.locale
      FROM hero_slides hs
      LEFT JOIN hero_slide_translations hst ON hs.id = hst.slide_id AND hst.locale = ?
      WHERE hs.page_slug = ? AND hs.is_active = 1
      ORDER BY hs.sort_order ASC, hs.id ASC
    `
    return await db.all(query, [locale, pageSlug])
  } catch (error) {
    return []
  }
}

// Import Client Components directly
import LaserTagPage from '../لیزر-تگ/LaserTagPage';
import LaserMazePage from '../لیزر-ماز/LaserMazePage';
import HorrorZonePage from '../حریم-وحشت/HorrorZonePage';
import HorrorCinemaPage from '../سینما-وحشت/HorrorCinemaPage';
import EscapeRoomPage from '../اتاق-فرار/EscapeRoomPage';
import AtashneshanPage from '../آتش-نشان/AtashneshanPage';
import KidsPlayPage from '../خانه-کودک/KidsPlayPage';
import ExcavatorPage from '../بیل-مکانیکی/ExcavatorPage';
import ShootingGameFourPlayerPage from '../تیراندازی-چهار-نفره/ShootingGameFourPlayerPage';
import FunTouchPage from '../فان-تاچ/FunTouchPageRedesign';
import BasketballArenaPage from '../بسکتبال-شهربازی/BasketballArenaPage';

// Import Metadata Generators
import { generateMetadata as generateLaserTagMetadata } from '../لیزر-تگ/page';
import { generateMetadata as generateLaserMazeMetadata } from '../لیزر-ماز/page';
import { generateMetadata as generateHorrorZoneMetadata } from '../حریم-وحشت/page';
import { generateMetadata as generateHorrorCinemaMetadata } from '../سینما-وحشت/page';
import { generateMetadata as generateEscapeRoomMetadata } from '../اتاق-فرار/page';
import { generateMetadata as generateAtashneshanMetadata } from '../آتش-نشان/page';
import { generateMetadata as generateKidsPlayMetadata } from '../خانه-کودک/page';
import { generateMetadata as generateExcavatorMetadata } from '../بیل-مکانیکی/product-metadata';
import { generateMetadata as generateShootingGameFourPlayerMetadata } from '../تیراندازی-چهار-نفره/page';
import { generateMetadata as generateFunTouchMetadata } from '../فان-تاچ/page';
import { generateMetadata as generateBasketballArenaMetadata } from '../بسکتبال-شهربازی/page';

const i18nNamespaces = ['common', 'home', 'products', 'contact'];
const basketballSlug = 'بسکتبال-شهربازی';
const legacyBasketballSlugs = new Set(['فلای-بال', 'فلاي-بال', 'fall-ball', 'fly-ball']);

// Fallback so product pages self-heal even if an on-demand revalidate is missed.
// Admin edits trigger immediate revalidation via the products API routes.
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    if (!process.env.DATABASE_URL) return [];
    const products = await getProductsWithSlugs();
    const supportedLngs = ['fa', 'en', 'ar'];

    const params = [];
    for (const locale of supportedLngs) {
      for (const product of products) {
        const productSlug = product.slug || product.id.toString();
        params.push({
          locale,
          slug: productSlug,
        });
      }
    }

    return params;
  } catch (e) {
    // DB not reachable during local build — pages will be rendered on-demand
    return [];
  }
}

export async function generateMetadata(props) {
  const { params } = props;
  const { locale, slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  // Delegation to custom pages metadata
  if (slug === 'لیزر-تگ') return generateLaserTagMetadata(props);
  if (slug === 'لیزر-ماز') return generateLaserMazeMetadata(props);
  if (slug === 'حریم-وحشت') return generateHorrorZoneMetadata(props);
  if (slug === 'سینما-وحشت') return generateHorrorCinemaMetadata(props);
  if (slug === 'اتاق-فرار') return generateEscapeRoomMetadata(props);
  if (slug === 'آتش-نشان') return generateAtashneshanMetadata(props);
  if (slug === 'خانه-کودک') return generateKidsPlayMetadata(props);
  if (slug === 'بیل-مکانیکی') return generateExcavatorMetadata(props);
  if (slug === 'تیراندازی-چهار-نفره') return generateShootingGameFourPlayerMetadata(props);
  if (slug === 'فان-تاچ') return generateFunTouchMetadata(props);
  if (slug === 'بسکتبال-شهربازی') return generateBasketballArenaMetadata(props);

  const product = await getProductData(slug);
  const translation = product?.translations?.[locale] || product?.translations?.['fa'] || {};

  if (!translation.name) {
    return {
      title: 'Product Not Found',
    };
  }

  const productUrl = `${siteUrl}${getUrl(locale, `/products/${slug}`)}`;

  const productImage = product.images && product.images.length > 0
    ? (product.images[0].startsWith('http') ? product.images[0] : `${siteUrl}${product.images[0]}`)
    : `${siteUrl}/logo.png`;

  const productName = translation.name || '';
  const nameWords = productName.split(' ').filter(w => w.length > 2).slice(0, 5);

  const keywords = [
    ...nameWords,
    locale === 'fa'
      ? `خرید ${productName}، فروش ${productName}، قیمت ${productName}، تجهیزات ${productName}، فان تک، تجهیزات شهربازی`
      : `buy ${productName}, ${productName} price, ${productName} equipment, funtec, amusement park equipment`
  ].join(', ');

  const rawDescription = translation.short_description || translation.name;
  // Optimize description: more concise and focused
  const optimizedDescription = locale === 'fa'
    ? `خرید ${productName} با بهترین قیمت و کیفیت. تولید کننده برتر تجهیزات شهربازی و تفریحی در ایران. گارانتی معتبر و خدمات پس از فروش فان‌تک.`
    : `Buy ${productName} with best quality and price. Leading manufacturer of amusement park equipment. FunTec warranty and after-sales service.`;

  return {
    title: `${translation.name} | فان تک`,
    description: optimizedDescription,
    keywords: keywords,
    alternates: {
      canonical: getUrl(locale, `/products/${slug}`),
      languages: {
        'fa-IR': `/products/${slug}`,
        'en-US': `/en/products/${slug}`,
        'ar-AE': `/ar/products/${slug}`,
      },
    },
    openGraph: {
      title: `${translation.name} | فان تک`,
      description: optimizedDescription,
      url: productUrl,
      siteName: 'فان تک',
      images: [
        {
          url: productImage,
          width: 1200,
          height: 630,
          alt: translation.name,
        },
      ],
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
      type: 'website',
    },
    other: {
      'product:name': translation.name,
      'product:description': optimizedDescription,
      'product:image': productImage,
      'product:brand': 'فان تک',
      'product:availability': 'in stock',
      'product:condition': 'new',
      'product:retailer': 'فان تک',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${translation.name} | فان تک`,
      description: optimizedDescription,
      images: [productImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function ProductDetailsPage(props) {
  const { params } = props;
  const { locale, slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  // Preserve existing links while consolidating the product under its search-friendly URL.
  if (legacyBasketballSlugs.has(slug)) {
    permanentRedirect(getUrl(locale, `/products/${encodeURIComponent(basketballSlug)}`));
  }

  const { resources } = await initTranslations(locale, i18nNamespaces);

  // Map product slug to hero page slug
  const heroPageMap = {
    'لیزر-تگ': 'laser-tag',
    'لیزر-ماز': 'laser-maze',
    'حریم-وحشت': 'horror-zone',
    'اتاق-فرار': 'horror-zone' // Or create a new one
  }
  const heroPageSlug = heroPageMap[slug] || null;
  const heroSlides = heroPageSlug ? await getHeroSlides(heroPageSlug, locale) : [];

  const renderCustomPage = (Component) => (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <main className="productdetail2-page-container">
        <Navbar2 locale={locale} />
        <ProductPageShell slug={slug} locale={locale}>
          <Component locale={locale} slides={heroSlides} />
        </ProductPageShell>
      </main>
    </TranslationsProvider>
  );

  if (slug === 'لیزر-تگ') return renderCustomPage(LaserTagPage);
  if (slug === 'لیزر-ماز') return renderCustomPage(LaserMazePage);
  if (slug === 'حریم-وحشت') return renderCustomPage(HorrorZonePage);
  if (slug === 'سینما-وحشت') return renderCustomPage(HorrorCinemaPage);
  if (slug === 'اتاق-فرار') return renderCustomPage(EscapeRoomPage);
  if (slug === 'آتش-نشان') return renderCustomPage(AtashneshanPage);
  if (slug === 'خانه-کودک') return renderCustomPage(KidsPlayPage);
  if (slug === 'بیل-مکانیکی') return renderCustomPage(ExcavatorPage);
  if (slug === 'تیراندازی-چهار-نفره') return renderCustomPage(ShootingGameFourPlayerPage);
  if (slug === 'فان-تاچ') return renderCustomPage(FunTouchPage);
  if (slug === 'بسکتبال-شهربازی') return renderCustomPage(BasketballArenaPage);

  const product = await getProductData(slug);

  if (!product) {
    notFound();
  }

  if (product?.custom_page_path) {
    const customPath = `/${locale}${product.custom_page_path}`;
    const currentPath = `/${locale}/products/${slug}`;

    if (customPath !== currentPath && !customPath.endsWith(slug)) {
      // redirect(customPath);
    }
  }

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <main className="productdetail2-page-container">
        <Navbar2 locale={locale} />
        <ProductPageShell slug={slug} locale={locale}>
          <ProductDetail product={product} />
        </ProductPageShell>
      </main>
    </TranslationsProvider>
  );
}
