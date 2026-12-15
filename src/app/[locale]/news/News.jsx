'use client'

import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Clock,
  Calendar,
  TrendingUp,
  Search,
  ArrowRight,
  Sparkles,
  Eye,
  BookOpen,
  ChevronRight,
  Filter,
  Newspaper,
  Zap,
  Star,
  ArrowUpRight,
} from 'lucide-react'

// Animation Variants
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
}

const scaleVariants = {
  hidden: { opacity: 1, scale: 1 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 100 },
  },
}

// News Card Component
const SEOSection = ({ t }) => (
  <section className="mt-20 relative" itemScope itemType="https://schema.org/FAQPage">
    {/* Background Effects */}
    <div className="absolute inset-0" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

    <div className="relative z-10">
      {/* Section Header */}
      <motion.div initial={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <span
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10
                        border border-blue-500/30 rounded-full text-blue-400 text-sm mb-4"
        >
          <Zap size={14} />
          {t('list.seoSection.badge')}
        </span>
        <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">{t('list.seoSection.title')}</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">{t('list.seoSection.subtitle')}</p>
      </motion.div>

      {/* SEO Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {/* Card 1 */}
        <motion.div
          variants={scaleVariants}
          className="group p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60
                    backdrop-blur-xl rounded-2xl border border-slate-700/50
                    hover:border-blue-500/50 transition-all duration-300"
          itemScope
          itemType="https://schema.org/Question"
        >
          <div
            className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600
                         rounded-2xl flex items-center justify-center mb-4
                         shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform"
          >
            <Newspaper size={24} className="text-white" />
          </div>
          <h3
            className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors"
            itemProp="name"
          >
            اخبار تجهیزات شهربازی
          </h3>
          <p className="text-slate-400 leading-relaxed text-sm" itemProp="acceptedAnswer">
            <strong className="text-blue-400">فان تک</strong> به عنوان پیشرو در تولید و فروش تجهیزات
            شهربازی، آخرین اخبار درباره <strong className="text-slate-300">لیزرتگ</strong>،
            <strong className="text-slate-300">لیزرماز</strong>،
            <strong className="text-slate-300">اتاق فرار</strong> و
            <strong className="text-slate-300">حریم وحشت</strong> را ارائه می‌دهد.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          variants={scaleVariants}
          className="group p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60
                    backdrop-blur-xl rounded-2xl border border-slate-700/50
                    hover:border-purple-500/50 transition-all duration-300"
          itemScope
          itemType="https://schema.org/Question"
        >
          <div
            className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600
                         rounded-2xl flex items-center justify-center mb-4
                         shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform"
          >
            <BookOpen size={24} className="text-white" />
          </div>
          <h3
            className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors"
            itemProp="name"
          >
            راهنمای راه‌اندازی
          </h3>
          <p className="text-slate-400 leading-relaxed text-sm" itemProp="acceptedAnswer">
            راهنمای جامع <strong className="text-slate-300">راه‌اندازی کافه گیم</strong>،
            <strong className="text-slate-300">مرکز تفریحی</strong> و
            <strong className="text-slate-300">شهربازی سرپوشیده</strong>. از انتخاب تجهیزات تا نصب و
            راه‌اندازی با جزئیات کامل.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          variants={scaleVariants}
          className="group p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60
                    backdrop-blur-xl rounded-2xl border border-slate-700/50
                    hover:border-cyan-500/50 transition-all duration-300
                    md:col-span-2 lg:col-span-1"
          itemScope
          itemType="https://schema.org/Question"
        >
          <div
            className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600
                         rounded-2xl flex items-center justify-center mb-4
                         shadow-lg shadow-cyan-500/25 group-hover:scale-110 transition-transform"
          >
            <Zap size={24} className="text-white" />
          </div>
          <h3
            className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors"
            itemProp="name"
          >
            تجهیزات تعاملی جدید
          </h3>
          <p className="text-slate-400 leading-relaxed text-sm" itemProp="acceptedAnswer">
            جدیدترین تجهیزات و تکنولوژی‌های نوین در صنعت سرگرمی. از{' '}
            <strong className="text-slate-300">دستگاه‌های مکانیکی</strong> و
            <strong className="text-slate-300">ویدئویی</strong> تا
            <strong className="text-slate-300">سیستم‌های هوشمند</strong>.
          </p>
        </motion.div>
      </motion.div>

      {/* Keywords Cloud */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-12 p-8 bg-gradient-to-br from-slate-800/40 to-slate-900/40
                  backdrop-blur-xl rounded-2xl border border-slate-700/30"
      >
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500
                         rounded-xl flex items-center justify-center"
          >
            <Star size={20} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">
            {t('list.seo.keywords.title') || 'کلمات کلیدی مرتبط'}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            'تجهیزات شهربازی',
            'لیزرتگ',
            'اتاق فرار',
            'لیزرماز',
            'حریم وحشت',
            'مرکز تفریحی',
            'کافه گیم',
            'شهربازی سرپوشیده',
            'بازی تعاملی',
            'تیم بیلدینگ',
            'سرگرمی خانوادگی',
            'تجهیزات بازی',
            'استاندارد بین‌المللی',
            'نصب تجهیزات',
            'طراحی لیزرماز',
            'راه‌اندازی اتاق فرار',
            'ایمنی',
          ].map((keyword, index) => (
            <motion.span
              key={keyword}
              initial={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="px-4 py-2 bg-slate-800/80 hover:bg-blue-500/20
                        border border-slate-700/50 hover:border-blue-500/50
                        rounded-full text-sm text-slate-300 hover:text-blue-400
                        transition-all duration-300 cursor-default"
            >
              {keyword}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
)

// Main News Component
const News = ({ initialNews = [], locale = 'fa' }) => {
  const { t } = useTranslation('news')
  const [news, setNews] = useState(initialNews)
  const [loading, setLoading] = useState(!initialNews.length)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  useEffect(() => {
    if (!initialNews.length) {
      const fetchNews = async () => {
        try {
          const response = await fetch(`/api/news?locale=${locale}`)
          if (!response.ok) throw new Error('Failed to fetch news')
          const data = await response.json()
          const newsArray = Array.isArray(data) ? data : data.data || []
          setNews(newsArray)
        } catch (error) {
          console.error('Error fetching news:', error)
        } finally {
          setLoading(false)
        }
      }
      fetchNews()
    } else {
      setLoading(false)
    }
  }, [initialNews.length, locale])

  const { filteredNews, featuredNews, regularNews } = useMemo(() => {
    const filtered = news.filter(
      (article) =>
        article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.created_at) - new Date(a.created_at)
      if (sortBy === 'oldest') return new Date(a.created_at) - new Date(b.created_at)
      if (sortBy === 'popular') return (b.views || 0) - (a.views || 0)
      return 0
    })

    const featured = sorted.find((article) => article.is_featured) || sorted[0]
    const regular = sorted.filter((article) => article.id !== featured?.id)

    return { filteredNews: sorted, featuredNews: featured, regularNews: regular }
  }, [news, searchTerm, sortBy])

  return (
    <main className="r-bound r-block r-library">
      <div>
        <Sign>{t('list.hero.badge')}</Sign>
        <h1>{t('list.hero.title')}</h1>
        <p>{t('list.hero.subtitle')}</p>
        <small>
          {news.length} {t('list.stats.articles')}　 •　 {t('list.stats.study')} {t('list.stats.free')}
        </small>
        <div className="r-filter">
          <input
            className="ft-search"
            type="search"
            aria-label={t('list.filters.searchPlaceholder')}
            placeholder={t('list.filters.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort">
            {['newest', 'oldest', 'popular'].map((v) => (
              <option key={v} value={v}>
                {t('list.filters.sortOptions.' + v)}
              </option>
            ))}
          </select>
        </div>
        {searchTerm && (
          <p role="status">
            {t('list.filters.resultsCount', { count: filteredNews.length, term: searchTerm })}
          </p>
        )}
        {filteredNews.length ? (
          <Journal items={filteredNews} locale={locale} />
        ) : loading ? (
          <p>{t('list.loading')}</p>
        ) : (
          <>
            <h2>{t('list.empty.title')}</h2>
            <p>{t('list.empty.body')}</p>
          </>
        )}
        {/* SEO Section */}
        <SEOSection t={t} />

        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: t('list.hero.title') || 'اخبار و مقالات فان تک',
                description: t('list.hero.subtitle') || 'آخرین اخبار و مقالات تخصصی',
                url: 'https://funtec.ir' + (locale === 'fa' ? '' : '/' + locale) + '/news',
                publisher: {
                  '@type': 'Organization',
                  name: 'فان تک',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://funtec.ir/logo.png',
                  },
                },
                mainEntity: {
                  '@type': 'ItemList',
                  itemListElement: news.slice(0, 10).map((article, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    item: {
                      '@type': 'NewsArticle',
                      headline: article.title,
                      description: article.excerpt,
                      image: article.image,
                      datePublished: article.created_at,
                      url: `https://funtec.ir/${locale}/news/${article.slug || article.id}`,
                    },
                  })),
                },
              },
              {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'خانه',
                    item: 'https://funtec.ir/fa',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'اخبار و مقالات',
                    item: 'https://funtec.ir/news',
                  },
                ],
              },
            ]),
          }}
        />
      </div>
    </main>
  )
}

export default News
import Journal from '../studio/Journal'
import { Sign } from '../studio/Kit'
