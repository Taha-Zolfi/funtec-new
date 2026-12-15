// مسیر: src/app/[locale]/news/[id]/page.js

import { notFound } from 'next/navigation';
import initTranslations from '../../../i18n';
import TranslationsProvider from '../../../components/TranslationsProvider';
import NewsDetail from '../NewsDetails';
import Navbar2 from '../../home2/Navbar2';
import { getNewsItemData, getRelatedNews } from '@/lib/data';
import { videoPosterUrl } from '@/lib/staticContent';
import NewsPageVisualShell from '@/app/admin/components/NewsPageVisualShell';

// Import Custom News Components
import PriceList1405 from '../custom/PriceList1405';
import SetupCost from '../custom/SetupCost';
import InstallmentSales from '../custom/InstallmentSales';
import EscapeRoomGuide from '../custom/EscapeRoomGuide';
import LaserTagProfit from '../custom/LaserTagProfit';
import ModernAmusement from '../custom/ModernAmusement';
import BestLaserTag from '../custom/BestLaserTag';
import ModernIndoorPark from '../custom/ModernIndoorPark';
import AmusementInvestment from '../custom/AmusementInvestment';
import KidsPlayCenterGuide from '../custom/KidsPlayCenterGuide';
import BestShootingGameGuide from '../custom/BestShootingGameGuide';
import FunTouchMetalVsWooden from '../custom/FunTouchMetalVsWooden';
import NewGroupGames2026 from '../custom/NewGroupGames2026';
import { shootingGuideArticle } from '../custom/shootingGuideData';
import { funTouchComparisonArticle } from '../custom/funTouchComparisonData';
import { groupGamesArticle } from '../custom/groupGamesData';

const i18nNamespaces = ['common', 'news', 'products'];

export const revalidate = 3600;
export const dynamicParams = true;

const customArticleMetadata = {
  [shootingGuideArticle.slug]: {
    article: shootingGuideArticle,
    image: '/ta1.webp',
    keywords: [
      'بهترین دستگاه تیراندازی شهربازی',
      'خرید دستگاه تیراندازی شهربازی',
      'قیمت دستگاه تیراندازی چهار نفره',
      'تیراندازی پنوماتیک شهربازی',
      'تجهیزات شهربازی فلزی',
      'دستگاه بازی گروهی',
    ],
  },
  [funTouchComparisonArticle.slug]: {
    article: funTouchComparisonArticle,
    image: '/ft1.webp',
    keywords: [
      'فان تاچ فلزی',
      'قیمت دستگاه فان تاچ',
      'مقایسه فان تاچ فلزی و چوبی',
      'دیوار لمسی شهربازی',
      'بازی واکنشی RGB',
      'تجهیزات خانه بازی',
    ],
  },
  [groupGamesArticle.slug]: {
    article: groupGamesArticle,
    image: '/bb1.webp',
    keywords: [
      'جدیدترین بازی گروهی شهربازی',
      'بسکتبال پنج نفره شهربازی',
      'دربی بسکتبال فلای بال',
      'بازی گروهی فان تک',
      'تجهیزات شهربازی ۱۴۰۵',
      'بازی رقابتی شهربازی',
    ],
  },
};

const customArticleComponents = {
  'لیست-قیمت-تجهیزات-شهربازی-1405': PriceList1405,
  'هزینه-راه-اندازی-شهربازی-سرپوشیده': SetupCost,
  'فروش-اقساطی-وسایل-شهربازی': InstallmentSales,
  'راهنمای-راه-اندازی-اتاق-فرار': EscapeRoomGuide,
  'سود-لیزرتگ-تجهیزات': LaserTagProfit,
  'تجهیزات-مدرن-شهربازی': ModernAmusement,
  'بهترین-تولید-کننده-لیزرتگ-ایران': BestLaserTag,
  'تجهیزات-شهربازی-سرپوشیده-مدرن': ModernIndoorPark,
  'درآمد-شهربازی-سرمایه-گذاری': AmusementInvestment,
  'راهنمای-خرید-تجهیزات-خانه-کودک': KidsPlayCenterGuide,
  'راهنمای-خرید-بهترین-دستگاه-تیراندازی-شهربازی': BestShootingGameGuide,
  'مقایسه-فان-تاچ-فلزی-با-نمونه-چوبی': FunTouchMetalVsWooden,
  'جدیدترین-بازی-های-گروهی-شهربازی-فان-تک': NewGroupGames2026,
};

export async function generateStaticParams() {
  return Object.keys(customArticleComponents).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const customMetadata = customArticleMetadata[decodedSlug];

  if (customMetadata) {
    const siteUrl = 'https://funtec.ir';
    const articleUrl = `${siteUrl}/${locale}/news/${decodedSlug}`;
    const imageUrl = `${siteUrl}${customMetadata.image}`;
    const { article, keywords } = customMetadata;

    return {
      title: `${article.title} | فان‌تک`,
      description: article.description,
      keywords,
      alternates: {
        canonical: articleUrl,
        languages: {
          'fa-IR': `${siteUrl}/fa/news/${decodedSlug}`,
          'en-US': `${siteUrl}/en/news/${decodedSlug}`,
          'ar-AE': `${siteUrl}/ar/news/${decodedSlug}`,
        },
      },
      openGraph: {
        title: article.title,
        description: article.description,
        url: articleUrl,
        siteName: 'فان‌تک',
        locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
        type: 'article',
        modifiedTime: '2026-07-17T00:00:00+03:30',
        authors: ['فان‌تک'],
        images: [{ url: imageUrl, width: 1200, height: 800, alt: article.heroAlt }],
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        description: article.description,
        images: [imageUrl],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
      },
    };
  }

  let article = await getNewsItemData(decodedSlug);

  if (!article) {
    return { title: 'News Not Found' };
  }

  let translation = {};
  if (article.translations && article.translations[locale]) {
    translation = article.translations[locale];
  } else if (article.translations && article.translations['fa']) {
    translation = article.translations['fa'];
  } else if (article.title) {
    translation = article;
  }

  if (!translation.title) {
    return {
      title: 'News Not Found',
    };
  }

  const siteUrl = 'https://funtec.ir';
  const articleUrl = `${siteUrl}/${locale}/news/${decodedSlug}`;
  const articleImage = article.image
    ? (article.image.startsWith('http') ? article.image : `${siteUrl}${article.image}`)
    : `${siteUrl}/logo.png`;

  const titleWords = translation.title.split(' ').filter(w => w.length > 3).slice(0, 5);
  const keywords = [
    ...titleWords,
    'فان تک',
    'اخبار فان تک',
    'تجهیزات شهربازی',
    locale === 'fa' ? 'اخبار تجهیزات شهربازی' : locale === 'en' ? 'amusement park equipment news' : 'أخبار معدات الملاهي'
  ].join(', ');

  const rawDescription = translation.excerpt || translation.title;
  const optimizedDescription = rawDescription.length > 160
    ? rawDescription.substring(0, 157).trim() + '...'
    : rawDescription;

  const articleVideo = article.video
    ? (article.video.startsWith('http') ? article.video : `${siteUrl}${article.video}`)
    : null;

  return {
    title: `${translation.title} | فان تک`,
    description: optimizedDescription,
    keywords: keywords,
    alternates: {
      canonical: articleUrl,
      languages: {
        'fa-IR': `${siteUrl}/fa/news/${decodedSlug}`,
        'en-US': `${siteUrl}/en/news/${decodedSlug}`,
        'ar-AE': `${siteUrl}/ar/news/${decodedSlug}`,
      },
    },
    openGraph: {
      title: `${translation.title} | فان تک`,
      description: optimizedDescription,
      url: articleUrl,
      siteName: 'فان تک',
      images: [
        {
          url: articleImage,
          width: 1200,
          height: 630,
          alt: translation.title,
        },
      ],
      videos: articleVideo ? [{ url: articleVideo }] : undefined,
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
      type: 'article',
      publishedTime: article.created_at,
      authors: ['فان تک'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${translation.title} | فان تک`,
      description: optimizedDescription,
      images: [articleImage],
    },
  };
}

export default async function NewsDetailsPage({ params }) {
  const { locale, slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const { resources } = await initTranslations(locale, i18nNamespaces);

  const renderCustom = (Component, { withVisualEdits = true, video = null } = {}) => {
    const content = (
      <TranslationsProvider namespaces={i18nNamespaces} locale={locale} resources={resources}>
        <main className="custom-news-loader">
          <Navbar2 locale={locale} />
          <Reading locale={locale}/>
          {video && (
            <div className="custom-news-video-wrap">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video src={video} poster={videoPosterUrl(video)} controls playsInline preload="none" />
            </div>
          )}
          <div className="r-reading"><Component locale={locale} /></div>
        </main>
      </TranslationsProvider>
    );

    if (!withVisualEdits) return content;

    return (
      <NewsPageVisualShell slug={decodedSlug} locale={locale}>
        {content}
      </NewsPageVisualShell>
    );
  };

  if (customArticleComponents[decodedSlug]) {
    let overrideVideo = null;
    try {
      const customNews = await getNewsItemData(decodedSlug);
      overrideVideo = customNews?.video || null;
    } catch (e) {
      // override fetch is best-effort; the page renders fine without it
    }

    return renderCustom(customArticleComponents[decodedSlug], {
      // These editorial pages are source-controlled and should not fetch or
      // mutate visual-editor data on every public page load.
      withVisualEdits: !customArticleMetadata[decodedSlug],
      video: overrideVideo,
    });
  }

  let articleData = null;
  let relatedArticles = [];

  try {
    const rawArticle = await getNewsItemData(decodedSlug);

    if (rawArticle) {
      let translation = {};

      if (rawArticle.translations && rawArticle.translations[locale]) {
        translation = rawArticle.translations[locale];
      } else if (rawArticle.translations && rawArticle.translations['fa']) {
        translation = rawArticle.translations['fa'];
      } else {
        translation = {
          title: rawArticle.title,
          excerpt: rawArticle.excerpt,
          content: rawArticle.content
        };
      }

      articleData = {
        id: rawArticle.id,
        slug: rawArticle.slug,
        image: rawArticle.image,
        video: rawArticle.video || null,
        is_featured: rawArticle.is_featured,
        views: rawArticle.views,
        created_at: rawArticle.created_at,
        ...translation
      };

      relatedArticles = await getRelatedNews(rawArticle.id, locale, 3);
    }
  } catch (error) {
    console.error(`Error fetching news with slug ${slug} on server:`, error);
  }

  if (!articleData || !articleData.title) {
    notFound();
  }

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <NewsPageVisualShell slug={decodedSlug} locale={locale}>
        <Navbar2 locale={locale} />
        <Reading locale={locale}/>
        <div className="r-reading"><NewsDetail initialArticle={articleData} relatedArticles={relatedArticles} locale={locale} /></div>
      </NewsPageVisualShell>
    </TranslationsProvider>
  );
}

import {Sign,copy} from '../../studio/Kit'
import Link from 'next/link'
function Reading({locale}){
return <div className="r-mast"><div className="r-bound"><Sign>FUNTEC　/　JOURNAL</Sign><Link href={(locale==='fa'?'':'/'+locale)+'/news'}>{copy(locale,'همه مقاله‌ها','All articles','كل المقالات')} ←</Link></div></div>
}
