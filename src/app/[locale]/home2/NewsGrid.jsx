'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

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

        const validNews = newsArray.filter((item) => item.title && item.slug).slice(0, 5)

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

  if (!news.length) return null
  return (
    <section className="r-block r-bound" id="news">
      <Title tag={t('newsSection.badge')} title={t('newsSection.title')}>
        <More href={getUrl(locale, '/news')}>{t('newsSection.viewAll')}</More>
      </Title>
      <p>{t('newsSection.subtitle')}</p>
      <Journal items={news.slice(0, 5)} locale={locale} />
    </section>
  )
}
export default NewsGrid
import { Title, More } from '../studio/Kit'
import { getUrl } from '@/lib/utils'
import Journal from '../studio/Journal'
