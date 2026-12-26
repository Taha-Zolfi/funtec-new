"use client"

import { getUrl } from '@/lib/utils'
import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import GridShine from './GridShine'
import './NewsGrid.css'

const NewsGrid = ({ locale = 'fa', initialNews = [] }) => {
  const { t } = useTranslation('home')
  const [news, setNews] = useState(initialNews)
  const [isVisible, setIsVisible] = useState(true)
  const sectionRef = useRef(null)

  // به‌روزرسانی state وقتی initialNews تغییر می‌کند (از server-side)
  useEffect(() => {
    if (initialNews && initialNews.length > 0) {
      setNews(initialNews)
    }
  }, [initialNews])

  // فقط اگر initialNews خالی بود، از client-side fetch استفاده می‌کنیم
  useEffect(() => {
    // اگر initialNews داده شده باشد، نیازی به fetch نیست
    if (initialNews && initialNews.length > 0) {
      return
    }

    const fetchNews = async () => {
      try {
        const response = await fetch(`/api/news?locale=${locale}`)
        if (!response.ok) {
          throw new Error('Failed to fetch news')
        }
        const data = await response.json()
        let newsArray = []
        if (Array.isArray(data)) {
          newsArray = data
        } else if (data.success && Array.isArray(data.data)) {
          newsArray = data.data
        }

        const validNews = newsArray
          .filter(item => item.title && item.slug)
          .slice(0, 5)

        setNews(validNews)

      } catch (error) {
        console.error('Error fetching news:', error)
      }
    }

    fetchNews()
  }, [locale, initialNews])

  if (!news || news.length === 0) {
    return null
  }

  const mainNews = news[0]
  const sideNews = news.slice(1, 5)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    if (locale === 'fa') {
      return date.toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } else if (locale === 'ar') {
      return date.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } else {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
  }

  return (
    <section
      className={`news-grid-section uni-sec ${isVisible ? 'visible' : ''}`}
      ref={sectionRef}
      id="news"
    >
      <GridShine seed={3} count={7} />
      <div className="news-container">
        {/* Header with Badge */}
        <div className="news-header">
          <span className="news-badge">
            {t('newsSection.badge', { defaultValue: locale === 'fa' ? 'اخبار و مقالات تخصصی شهربازی' : 'Industry Insights' })}
          </span>
          <h2 className="news-title">
            {t('newsSection.title', { defaultValue: locale === 'fa' ? 'تازه‌ترین اخبار و مقالات تخصصی صنعت تفریحات' : 'Latest Amusement Industry Insights' })}
          </h2>
          <p className="news-intro">
            {t('newsSection.subtitle', { defaultValue: locale === 'fa' ? 'تحلیل روندهای سرگرمی، راهنمای خرید تجهیزات شهربازی و معرفی فناوری‌های مدرن' : 'Industry trends, equipment purchasing guides, and modern amusement technologies.' })}
          </p>
        </div>

        <div className="news-grid">
          {/* Main News - Large Featured Article */}
          <Link
            href={getUrl(locale, `/news/${mainNews.slug || mainNews.id}`)}
            className="news-card main-news scroll-animate delay-1"
            prefetch={false}
          >
            <div className="main-news-image">
              {mainNews.image ? (
                <Image
                  src={mainNews.image}
                  alt={mainNews.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="main-img"
                  loading="lazy"
                />
              ) : (
                <div className="main-placeholder">
                  <div className="placeholder-gradient" />
                </div>
              )}
              <div className="main-overlay">
                <span className="read-more-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {t('newsSection.readMore') || 'ادامه مطلب'}
                </span>
              </div>
            </div>
            <div className="main-news-content">
              <div className="main-category">
                <span className="category-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </span>
                {mainNews.category || t('newsSection.category') || 'اخبار'}
              </div>
              <h2 className="main-title">{mainNews.title}</h2>
              <div className="main-meta">
                <span className="main-date">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {formatDate(mainNews.created_at)}
                </span>
                {mainNews.author && (
                  <span className="main-author">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    {mainNews.author}
                  </span>
                )}
              </div>
            </div>
          </Link>

          {/* Side News - Vertical Stack */}
          <div className="side-news-container">
            {sideNews.map((item, index) => (
              <Link
                key={item.id}
                href={getUrl(locale, `/news/${item.slug || item.id}`)}
                className={`side-news-card scroll-animate delay-${index + 2}`}
                prefetch={false}
              >
                <div className="side-news-inner">
                  <div className="side-news-content">
                    <div className="side-category-badge">
                      <span className="category-dot" />
                      {item.category || t('newsSection.category') || 'اخبار'}
                    </div>
                    <h3 className="side-title">{item.title}</h3>
                    <div className="side-meta">
                      <span className="side-date">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {formatDate(item.created_at)}
                      </span>
                    </div>
                  </div>
                  <div className="side-news-image-wrapper">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="side-img"
                      />
                    ) : (
                      <div className="side-placeholder">
                        <div className="placeholder-gradient" />
                      </div>
                    )}
                    <div className="side-overlay">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="16" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="news-cta">
          <Link href={getUrl(locale, '/blog')} className="news-link-button">
            <span>
              {t('newsSection.viewAll', { defaultValue: locale === 'fa' ? 'مشاهده تمام مقالات و اخبار تخصصی شهربازی' : 'View All Industry Articles' })}
              <div className="arrow-container">
                <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={locale === 'fa' ? "M19 12H5M12 19l-7-7 7-7" : "M5 12h14M12 5l7 7-7 7"} />
                </svg>
              </div>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NewsGrid
