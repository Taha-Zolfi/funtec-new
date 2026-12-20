// مسیر: src/app/[locale]/news/NewsDetails.js

'use client';

import React, { useState, useCallback, memo, useEffect } from 'react';
import { getUrl } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, Share2, Bookmark, Heart, ChevronLeft, HelpCircle } from 'lucide-react';
import { videoPosterUrl } from '@/lib/staticContent';
import './NewsDetails.css';

const BackgroundElements = memo(() => (
  <><div className="news-detail-background" /><div className="news-detail-floating-elements"><div className="news-detail-orb news-detail-orb-1" /><div className="news-detail-orb news-detail-orb-2" /></div></>
));
BackgroundElements.displayName = 'BackgroundElements';

const ArticleHero = memo(({ article, locale }) => {
  const { t } = useTranslation('news');
  if (!article) return null;

  return (
    <section className="article-hero">
      <div className="hero-background-image">
        <Image
          src={article.image || '/placeholder.webp'}
          alt={article.title || 'تصویر خبر'}
          fill
          className="hero-bg-img"
          priority
          sizes="100vw"
          quality={85}
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="breadcrumb">
          <Link href={`/${locale}`}>{t('common:home', 'خانه')}</Link> {/* Assuming 'home' is in 'common' namespace */}
          <span className="breadcrumb-separator">/</span>
          <Link href={getUrl(locale, '/blog')}>{t('details.breadcrumb')}</Link>
        </div>
        <h1 className="article-title">{article.title}</h1>
        <p className="article-excerpt">{article.excerpt}</p>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span className="scroll-text">{t('details.hero.scroll', 'اسکرول کنید')}</span>
      </div>
    </section>
  );
});
ArticleHero.displayName = 'ArticleHero';

const ArticleVideo = memo(({ video, title }) => {
  if (!video) return null;

  return (
    <div className="article-featured-video">
      <video
        src={video}
        poster={videoPosterUrl(video)}
        controls
        playsInline
        preload="none"
        aria-label={title || 'ویدیوی خبر'}
      />
    </div>
  );
});
ArticleVideo.displayName = 'ArticleVideo';

// Table of Contents Component
const TableOfContents = memo(({ content }) => {
  const { t } = useTranslation('news');
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [clickedId, setClickedId] = useState('');

  // تابع smooth scroll با انیمیشن روان
  const smoothScrollTo = (element, offset = 120) => {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    // استفاده از requestAnimationFrame برای انیمیشن روان
    const startPosition = window.pageYOffset;
    const distance = offsetPosition - startPosition;
    const duration = 800; // مدت زمان انیمیشن (میلی‌ثانیه)
    let start = null;

    const easeInOutCubic = (t) => {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animation = (currentTime) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);

      window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));

      if (progress < 1) {
        requestAnimationFrame(animation);
      } else {
        // اضافه کردن highlight animation بعد از رسیدن
        element.classList.add('heading-highlight');
        setTimeout(() => {
          element.classList.remove('heading-highlight');
        }, 2000);
      }
    };

    requestAnimationFrame(animation);
  };

  useEffect(() => {
    // صبر می‌کنیم تا DOM رندر شود
    const timer = setTimeout(() => {
      const articleText = document.querySelector('.article-text');
      if (!articleText) return;

      const h2Elements = Array.from(articleText.querySelectorAll('h2, h3'));

      const extractedHeadings = h2Elements.map((heading, index) => {
        const id = heading.id || `heading-${index}`;
        if (!heading.id) heading.id = id;

        return {
          id,
          text: heading.textContent.trim(),
          level: heading.tagName.toLowerCase()
        };
      });

      setHeadings(extractedHeadings);

      // Scroll spy برای فعال کردن heading فعلی
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
              setClickedId(''); // پاک کردن clicked state بعد از رسیدن
            }
          });
        },
        {
          rootMargin: '-20% 0% -60% 0%',
          threshold: [0, 0.25, 0.5, 0.75, 1]
        }
      );

      h2Elements.forEach((el) => observer.observe(el));

      return () => {
        h2Elements.forEach((el) => observer.unobserve(el));
      };
    }, 100);

    return () => clearTimeout(timer);
  }, [content]);

  const handleClick = (e, headingId) => {
    e.preventDefault();
    const target = document.getElementById(headingId);
    if (target) {
      setClickedId(headingId);
      smoothScrollTo(target, 120);
    }
  };

  if (headings.length === 0) return null;

  return (
    <div className="table-of-contents">
      <h3 className="toc-title">{t('details.toc.title', 'فهرست مطالب')}</h3>
      <ul className="toc-list">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={`toc-item toc-${heading.level} ${activeId === heading.id ? 'active' : ''
              } ${clickedId === heading.id ? 'clicked' : ''
              }`}
          >
            <a
              href={`#${heading.id}`}
              onClick={(e) => handleClick(e, heading.id)}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
});
TableOfContents.displayName = 'TableOfContents';

// بهبود محتوا با internal links و ساختار بهتر
const ArticleContent = memo(({ content, locale }) => {
  const { t } = useTranslation('news');
  const [processedContent, setProcessedContent] = useState(content);

  useEffect(() => {
    if (!content) return;

    // پردازش محتوا برای اضافه کردن internal links
    let processed = content;

    // اضافه کردن لینک به صفحات محصولات در صورت وجود کلمات کلیدی
    const productKeywords = {
      'لیزرتگ': `/fa/products/لیزر-تگ`,
      'laser tag': `/en/products/لیزر-تگ`,
      'ليزر تاج': `/ar/products/لیزر-تگ`,
      'لیزرماز': `/fa/products/لیزر-ماز`,
      'laser maze': `/en/products/لیزر-ماز`,
      'متاهة الليزر': `/ar/products/لیزر-ماز`,
      'اتاق فرار': `/fa/products/اتاق-فرار`,
      'escape room': `/en/products/اتاق-فرار`,
      'غرفة الهروب': `/ar/products/اتاق-فرار`,
      'حریم وحشت': `/fa/products/حریم-وحشت`,
      'horror zone': `/en/products/حریم-وحشت`,
      'منطقة الرعب': `/ar/products/حریم-وحشت`,
    };

    // اضافه کردن لینک به صفحه اخبار
    const newsLink = getUrl(locale, '/blog');
    processed = processed.replace(
      /(اخبار|news|الأخبار)/gi,
      `<a href="${newsLink}" class="internal-link">$1</a>`
    );

    // اضافه کردن ID به headings برای Table of Contents
    const parser = new DOMParser();
    const doc = parser.parseFromString(processed, 'text/html');
    const headings = doc.querySelectorAll('h2, h3');
    headings.forEach((heading, index) => {
      if (!heading.id) {
        heading.id = `heading-${index}`;
      }
    });
    processed = doc.body.innerHTML;

    setProcessedContent(processed);
  }, [content, locale]);

  return (
    <main className="article-main-content">
      <div className="article-text" dangerouslySetInnerHTML={{ __html: processedContent || t('details.noContent', 'محتوایی برای نمایش وجود ندارد.') }} />
    </main>
  );
});
ArticleContent.displayName = 'ArticleContent';

const ArticleSidebar = memo(({ article, readingTime, formattedDate, onLike, onBookmark, onShare }) => {
  const { t } = useTranslation('news');
  if (!article) return null;

  return (
    <aside className="article-sidebar">
      <div className="sidebar-block">
        <div className="sidebar-header"><Clock size={20} /><h3 className="sidebar-title">{t('details.sidebar.title')}</h3></div>
        <div className="meta-grid">
          <div className="meta-item"><div className="meta-icon-wrapper"><Calendar size={18} /></div><div><strong>{t('details.sidebar.publishDate')}</strong><span>{formattedDate}</span></div></div>
          <div className="meta-item"><div className="meta-icon-wrapper"><Clock size={18} /></div><div><strong>{t('details.sidebar.readingTimeLabel')}</strong><span>{t('details.sidebar.readingTimeText', { time: readingTime })}</span></div></div>
        </div>
      </div>
      <div className="sidebar-block">
        <div className="sidebar-header"><Share2 size={20} /><h3 className="sidebar-title">{t('details.sidebar.interactionTitle')}</h3></div>
        <div className="action-buttons">
          <button className="action-btn" onClick={onLike}><Heart size={16} /><span>{t('details.sidebar.likes', { count: '' })}</span><div className="btn-ripple"></div></button>
          <button className="action-btn" onClick={onBookmark}><Bookmark size={16} /><span>{t('details.sidebar.bookmark')}</span><div className="btn-ripple"></div></button>
          <button className="action-btn" onClick={onShare}><Share2 size={16} /><span>{t('details.sidebar.share')}</span><div className="btn-ripple"></div></button>
        </div>
      </div>
    </aside>
  );
});
ArticleSidebar.displayName = 'ArticleSidebar';

const RelatedArticles = memo(({ articles = [], locale }) => {
  const { t } = useTranslation('news');

  if (!articles || articles.length === 0) {
    return (
      <section className="related-articles">
        <h2 className="section-title">{t('details.related.title', 'مقالات مرتبط')}</h2>
        <div className="empty-related">
          <p>{t('details.related.emptyText', 'مقاله مرتبطی یافت نشد.')}</p>
          <Link href={getUrl(locale, '/blog')} className="back-to-news-btn">
            <ChevronLeft size={18} />
            <span>{t('details.related.backButton', 'بازگشت به اخبار')}</span>
            <div className="btn-shine"></div>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="related-articles">
      <h2 className="section-title">{t('details.related.title', 'مقالات مرتبط')}</h2>
      <div className="related-articles-grid">
        {articles.map((article) => (
          <Link
            key={article.id}
            href={`/${locale}/news/${article.slug || article.id}`}
            className="related-article-card"
          >
            {article.image && (
              <div className="related-article-image">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            )}
            <div className="related-article-content">
              <h3 className="related-article-title">{article.title}</h3>
              {article.excerpt && (
                <p className="related-article-excerpt">
                  {article.excerpt.length > 100
                    ? article.excerpt.substring(0, 100) + '...'
                    : article.excerpt
                  }
                </p>
              )}
              <div className="related-article-meta">
                <span className="related-article-date">
                  {new Date(article.created_at).toLocaleDateString(
                    locale === 'fa' ? 'fa-IR' : locale === 'en' ? 'en-US' : 'ar-AE',
                    { year: 'numeric', month: 'short', day: 'numeric' }
                  )}
                </span>
                {article.views > 0 && (
                  <span className="related-article-views">
                    {article.views} {t('details.related.views', 'بازدید')}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
      <Link href={getUrl(locale, '/blog')} className="back-to-news-btn">
        <ChevronLeft size={18} />
        <span>{t('details.related.backButton', 'بازگشت به اخبار')}</span>
        <div className="btn-shine"></div>
      </Link>
    </section>
  );
});
RelatedArticles.displayName = 'RelatedArticles';

// FAQ Component با Schema
const FAQSection = memo(({ article, locale }) => {
  const { t } = useTranslation('news');

  // استخراج سوالات احتمالی از محتوا یا استفاده از FAQ پیش‌فرض
  const faqs = [
    {
      question: locale === 'fa'
        ? `آیا ${article.title} برای کسب و کار من مناسب است؟`
        : locale === 'en'
          ? `Is ${article.title} suitable for my business?`
          : `هل ${article.title} مناسب لعملي؟`,
      answer: locale === 'fa'
        ? `برای دریافت مشاوره رایگان و اطلاعات بیشتر درباره ${article.title}، با تیم متخصص فان تک تماس بگیرید. ما بهترین راهکارها را برای کسب و کار شما ارائه می‌دهیم.`
        : locale === 'en'
          ? `For free consultation and more information about ${article.title}, contact Funtec's expert team. We provide the best solutions for your business.`
          : `للحصول على استشارة مجانية ومزيد من المعلومات حول ${article.title}، اتصل بفريق فان تك المتخصص. نقدم أفضل الحلول لعملك.`
    },
    {
      question: locale === 'fa'
        ? `چگونه می‌توانم اطلاعات بیشتری درباره ${article.title} دریافت کنم؟`
        : locale === 'en'
          ? `How can I get more information about ${article.title}?`
          : `كيف يمكنني الحصول على مزيد من المعلومات حول ${article.title}؟`,
      answer: locale === 'fa'
        ? `شما می‌توانید از طریق صفحه تماس با ما، با تیم فان تک ارتباط برقرار کنید. همچنین می‌توانید مقالات مرتبط دیگر ما را مطالعه کنید.`
        : locale === 'en'
          ? `You can contact Funtec team through our contact page. You can also read our other related articles.`
          : `يمكنك الاتصال بفريق فان تك من خلال صفحة الاتصال بنا. يمكنك أيضًا قراءة مقالاتنا الأخرى ذات الصلة.`
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <section className="article-faq-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="faq-header">
        <HelpCircle size={24} />
        <h2 className="faq-title">{t('details.faq.title', 'سوالات متداول')}</h2>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <h3 className="faq-question">{faq.question}</h3>
            <p className="faq-answer">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
});
FAQSection.displayName = 'FAQSection';

export default function NewsDetail({ initialArticle, relatedArticles = [], locale: propLocale }) {
  const { t, i18n } = useTranslation('news');
  const [article] = useState(initialArticle);

  const handleLike = useCallback(() => console.log("Liking article:", article?.id), [article]);
  const handleBookmark = useCallback(() => console.log("Bookmarking article:", article?.id), [article]);
  const handleShare = useCallback(() => {
    if (navigator.share && article) {
      navigator.share({ title: article.title, text: article.excerpt, url: window.location.href });
    } else {
      alert(t('details.shareFallback', 'برای اشتراک گذاری، لینک صفحه را کپی کنید.'));
    }
  }, [article, t]);

  if (!article) return <div className="loading-state">{t('details.loading', 'در حال بارگذاری...')}</div>;

  const formattedDate = new Date(article.created_at).toLocaleDateString(i18n.language === 'fa' ? 'fa-IR' : i18n.language, { year: 'numeric', month: 'long', day: 'numeric' });
  const readingTime = Math.ceil((article.content?.split(' ').length || 0) / 200);

  // ساخت URL کامل برای تصویر و مقاله
  const siteUrl = 'https://funtec.ir';
  const articleImage = article.image
    ? (article.image.startsWith('http') ? article.image : `${siteUrl}${article.image}`)
    : `${siteUrl}/logo.png`;
  const articleUrl = `${siteUrl}/${i18n.language}/news/${article.slug || article.id}`;

  // محاسبه تعداد کلمات برای SEO
  const wordCount = article.content ? article.content.replace(/<[^>]*>/g, '').split(/\s+/).length : 0;

  // Breadcrumb Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: i18n.language === 'fa' ? 'خانه' : i18n.language === 'en' ? 'Home' : 'الرئيسية',
        item: `${siteUrl}/${i18n.language}`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: i18n.language === 'fa' ? 'اخبار' : i18n.language === 'en' ? 'News' : 'الأخبار',
        item: siteUrl + getUrl(i18n.language, '/blog')
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: articleUrl
      }
    ]
  };

  // Article Schema بهبود یافته
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    name: article.title,
    description: article.excerpt || article.title,
    image: [articleImage],
    datePublished: new Date(article.created_at).toISOString(),
    dateModified: new Date(article.created_at).toISOString(),
    author: {
      '@type': 'Organization',
      name: 'فان تک',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`
      }
    },
    publisher: {
      '@type': 'Organization',
      name: 'فان تک',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
        width: 512,
        height: 512
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl
    },
    articleBody: article.content || article.excerpt,
    articleSection: i18n.language === 'fa' ? 'اخبار' : i18n.language === 'en' ? 'News' : 'الأخبار',
    keywords: article.title,
    inLanguage: i18n.language === 'fa' ? 'fa-IR' : i18n.language === 'en' ? 'en-US' : 'ar-AE',
    wordCount: wordCount,
    timeRequired: `PT${readingTime}M`,
    ...(article.views && {
      interactionStatistic: {
        '@type': 'InteractionCounter',
        interactionType: 'https://schema.org/ReadAction',
        userInteractionCount: article.views
      }
    })
  };

  // Video Schema — برای نتایج غنی ویدیو در گوگل
  const videoPoster = videoPosterUrl(article.video);
  const videoSchema = article.video ? {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: article.title,
    description: article.excerpt || article.title,
    thumbnailUrl: [videoPoster ? `${siteUrl}${videoPoster}` : articleImage],
    uploadDate: new Date(article.created_at).toISOString(),
    contentUrl: article.video.startsWith('http') ? article.video : `${siteUrl}${article.video}`,
    embedUrl: articleUrl,
  } : null;

  return (
    <div className="news-detail-page loaded">
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {/* Video Schema */}
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}
      <BackgroundElements />
      <ArticleHero article={article} locale={i18n.language} />
      <ArticleVideo video={article.video} title={article.title} />
      <div className="news-detail-container">
        <div className="article-layout">
          <div className="article-main-wrapper">
            <TableOfContents content={article.content} />
            <ArticleContent content={article.content} locale={propLocale || i18n.language} />
          </div>
          <ArticleSidebar article={article} readingTime={readingTime} formattedDate={formattedDate} onLike={handleLike} onBookmark={handleBookmark} onShare={handleShare} />
        </div>
        <FAQSection article={article} locale={propLocale || i18n.language} />
        <RelatedArticles articles={relatedArticles} locale={propLocale || i18n.language} />
      </div>
    </div>
  );
}