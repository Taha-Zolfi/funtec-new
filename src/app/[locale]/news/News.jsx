"use client"

import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Clock, Calendar, TrendingUp, Search, ArrowRight,
  Sparkles, Eye, BookOpen, ChevronRight, Filter,
  Newspaper, Zap, Star, ArrowUpRight
} from 'lucide-react'

// Animation Variants
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

const itemVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  }
}

const scaleVariants = {
  hidden: { opacity: 1, scale: 1 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 100 }
  }
}

// Floating Particles Component
const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
        initial={{
          x: Math.random() * 100 + '%',
          y: Math.random() * 100 + '%',
          scale: Math.random() * 0.5 + 0.5
        }}
        animate={{
          y: [null, '-20%', null],
          opacity: [0.2, 0.8, 0.2]
        }}
        transition={{
          duration: Math.random() * 5 + 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    ))}
  </div>
)

// News Card Component
const NewsCard = ({ article, index, locale, t }) => {
  const readingTime = Math.max(1, Math.ceil((article.excerpt?.split(' ').length || 0) / 100))

  return (
    <motion.article
      variants={itemVariants}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
      itemScope
      itemType="https://schema.org/NewsArticle"
    >
      <Link
        href={`/${locale}/news/${article.slug || article.id}`}
        className="block relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 
                   backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-700/50
                   hover:border-blue-500/50 transition-all duration-500
                   shadow-lg shadow-black/20 hover:shadow-blue-500/10 hover:shadow-2xl"
        itemProp="url"
      >
        {/* Image Container */}
        <div className="relative h-52 overflow-hidden" itemProp="image">
          {article.image ? (
            <>
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority={index < 6}
                unoptimized
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700
                           flex items-center justify-center">
              <span className="text-5xl font-bold text-white/20">
                {article.title?.[0] || 'N'}
              </span>
            </div>
          )}

          {/* Date Badge */}
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-blue-600/90 backdrop-blur-sm
                         rounded-full text-xs font-medium text-white flex items-center gap-1.5
                         shadow-lg shadow-blue-500/25">
            <Calendar size={12} />
            {article.created_at ? new Date(article.created_at).toLocaleDateString(
              locale === 'fa' ? 'fa-IR' : locale === 'en' ? 'en-US' : 'ar-AE',
              { month: 'short', day: 'numeric' }
            ) : '---'}
          </div>

          {/* Reading Time */}
          <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm
                         rounded-full text-xs text-slate-300 flex items-center gap-1.5">
            <Clock size={12} />
            <span>{readingTime} {t('list.item.minutes') || 'دقیقه'}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <h3
            className="text-lg font-bold text-white line-clamp-2 leading-relaxed
                      group-hover:text-blue-400 transition-colors duration-300"
            itemProp="headline"
          >
            {article.title}
          </h3>

          <p
            className="text-slate-400 text-sm line-clamp-2 leading-relaxed"
            itemProp="description"
          >
            {article.excerpt || article.title}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Eye size={14} />
              <span>{article.views || Math.floor(Math.random() * 1000)}</span>
            </div>

            <div className="flex items-center gap-2 text-blue-400 text-sm font-medium
                          group-hover:text-blue-300 transition-colors">
              <span>{t('list.detailsButton') || 'ادامه مطلب'}</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 
                                                 group-hover:-translate-y-1" />
            </div>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                       transition-opacity duration-500 pointer-events-none
                       bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5" />
      </Link>
    </motion.article>
  )
}

// Featured News Card
const FeaturedCard = ({ article, locale, t }) => {
  if (!article) return null

  return (
    <motion.section
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mb-16"
    >
      <Link
        href={`/${locale}/news/${article.slug || article.id}`}
        className="group block relative rounded-3xl overflow-hidden
                  bg-gradient-to-br from-slate-800/90 to-slate-900/90
                  border border-slate-700/50 hover:border-blue-500/50
                  transition-all duration-500 shadow-2xl shadow-black/30"
        itemScope
        itemType="https://schema.org/NewsArticle"
      >
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Image Side */}
          <div className="relative h-72 lg:h-[450px]" itemProp="image">
            <Image
              src={article.image || '/placeholder.webp'}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/50 to-slate-900 
                           hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent lg:hidden" />

            {/* Featured Badge */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2
                        bg-gradient-to-r from-blue-600 to-purple-600 rounded-full
                        shadow-lg shadow-blue-500/30"
            >
              <Sparkles size={16} className="text-yellow-300" />
              <span className="text-white text-sm font-bold">
                {t('list.featured.badge') || 'خبر ویژه'}
              </span>
            </motion.div>
          </div>

          {/* Content Side */}
          <div className="relative p-8 lg:p-12 flex flex-col justify-center">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />

            <div className="relative z-10 space-y-6">
              {/* Meta */}
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-2 px-3 py-1 bg-slate-800/80 rounded-full">
                  <Calendar size={14} className="text-blue-400" />
                  {article.created_at ? new Date(article.created_at).toLocaleDateString(
                    locale === 'fa' ? 'fa-IR' : locale === 'en' ? 'en-US' : 'ar-AE',
                    { year: 'numeric', month: 'long', day: 'numeric' }
                  ) : '---'}
                </span>
                <span className="flex items-center gap-2 px-3 py-1 bg-slate-800/80 rounded-full">
                  <BookOpen size={14} className="text-purple-400" />
                  {Math.ceil((article.excerpt?.split(' ').length || 0) / 100)} {t('list.item.minutes')}
                </span>
              </div>

              {/* Title */}
              <h2
                className="text-2xl lg:text-4xl font-black text-white leading-tight
                          group-hover:text-blue-400 transition-colors duration-300"
                itemProp="headline"
              >
                {article.title}
              </h2>

              {/* Excerpt */}
              <p
                className="text-slate-400 text-lg leading-relaxed line-clamp-3"
                itemProp="description"
              >
                {article.excerpt || article.title}
              </p>

              {/* CTA Button */}
              <motion.div
                className="inline-flex items-center gap-3 px-6 py-3 
                          bg-gradient-to-r from-blue-600 to-blue-500
                          hover:from-blue-500 hover:to-blue-400
                          rounded-xl text-white font-bold shadow-lg shadow-blue-500/25
                          transition-all duration-300 group-hover:shadow-blue-500/40"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{t('list.featured.study') || 'مطالعه کامل'}</span>
                <ArrowRight size={18} className={`${locale === 'fa' || locale === 'ar' ? 'rotate-180' : ''} transition-transform group-hover:-translate-x-1`} />
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.section>
  )
}

// SEO Section Component
const SEOSection = ({ t }) => (
  <section
    className="mt-20 relative"
    itemScope
    itemType="https://schema.org/FAQPage"
  >
    {/* Background Effects */}
    <div className="absolute inset-0" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

    <div className="relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 
                        border border-blue-500/30 rounded-full text-blue-400 text-sm mb-4">
          <Zap size={14} />
          {t('list.seoSection.badge')}
        </span>
        <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
          {t('list.seoSection.title')}
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          {t('list.seoSection.subtitle')}
        </p>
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
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 
                         rounded-2xl flex items-center justify-center mb-4
                         shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform">
            <Newspaper size={24} className="text-white" />
          </div>
          <h3
            className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors"
            itemProp="name"
          >
            اخبار تجهیزات شهربازی
          </h3>
          <p
            className="text-slate-400 leading-relaxed text-sm"
            itemProp="acceptedAnswer"
          >
            <strong className="text-blue-400">فان تک</strong> به عنوان پیشرو در تولید و فروش تجهیزات شهربازی،
            آخرین اخبار درباره <strong className="text-slate-300">لیزرتگ</strong>،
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
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 
                         rounded-2xl flex items-center justify-center mb-4
                         shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform">
            <BookOpen size={24} className="text-white" />
          </div>
          <h3
            className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors"
            itemProp="name"
          >
            راهنمای راه‌اندازی
          </h3>
          <p
            className="text-slate-400 leading-relaxed text-sm"
            itemProp="acceptedAnswer"
          >
            راهنمای جامع <strong className="text-slate-300">راه‌اندازی کافه گیم</strong>،
            <strong className="text-slate-300">مرکز تفریحی</strong> و
            <strong className="text-slate-300">شهربازی سرپوشیده</strong>.
            از انتخاب تجهیزات تا نصب و راه‌اندازی با جزئیات کامل.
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
          <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 
                         rounded-2xl flex items-center justify-center mb-4
                         shadow-lg shadow-cyan-500/25 group-hover:scale-110 transition-transform">
            <Zap size={24} className="text-white" />
          </div>
          <h3
            className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors"
            itemProp="name"
          >
            تجهیزات تعاملی جدید
          </h3>
          <p
            className="text-slate-400 leading-relaxed text-sm"
            itemProp="acceptedAnswer"
          >
            جدیدترین تجهیزات و تکنولوژی‌های نوین در صنعت سرگرمی.
            از <strong className="text-slate-300">دستگاه‌های مکانیکی</strong> و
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
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 
                         rounded-xl flex items-center justify-center">
            <Star size={20} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">
            {t('list.seo.keywords.title') || 'کلمات کلیدی مرتبط'}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            'تجهیزات شهربازی', 'لیزرتگ', 'اتاق فرار', 'لیزرماز', 'حریم وحشت',
            'مرکز تفریحی', 'کافه گیم', 'شهربازی سرپوشیده', 'بازی تعاملی',
            'تیم بیلدینگ', 'سرگرمی خانوادگی', 'تجهیزات بازی', 'استاندارد بین‌المللی',
            'نصب تجهیزات', 'طراحی لیزرماز', 'راه‌اندازی اتاق فرار', 'ایمنی'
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
          const newsArray = Array.isArray(data) ? data : (data.data || [])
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
    const filtered = news.filter(article =>
      article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.created_at) - new Date(a.created_at)
      if (sortBy === 'oldest') return new Date(a.created_at) - new Date(b.created_at)
      if (sortBy === 'popular') return (b.views || 0) - (a.views || 0)
      return 0
    })

    const featured = sorted.find(article => article.is_featured) || sorted[0]
    const regular = sorted.filter(article => article.id !== featured?.id)

    return { filteredNews: sorted, featuredNews: featured, regularNews: regular }
  }, [news, searchTerm, sortBy])

  // Loading State
  if (loading && news.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 
                     flex items-center justify-center">
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          className="text-center space-y-6"
        >
          <div className="relative w-20 h-20 mx-auto">
            <motion.div
              className="absolute inset-0 border-4 border-blue-500/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-2 border-4 border-t-blue-500 border-r-transparent 
                        border-b-transparent border-l-transparent rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <Newspaper size={28} className="absolute inset-0 m-auto text-blue-400" />
          </div>
          <p className="text-slate-400 font-medium">
            {t('list.loading') || 'در حال بارگذاری اخبار...'}
          </p>
        </motion.div>
      </div>
    )
  }

  // Empty State
  if (news.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 
                     flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="w-24 h-24 mx-auto bg-slate-800/50 rounded-full flex items-center justify-center">
            <Newspaper size={40} className="text-slate-600" />
          </div>
          <h3 className="text-xl font-bold text-white">{t('list.empty.title')}</h3>
          <p className="text-slate-400">{t('list.empty.body')}</p>
        </motion.div>
      </div>
    )
  }

  return (
    <main
      className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 
                relative overflow-hidden"
      itemScope
      itemType="https://schema.org/CollectionPage"
    >
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />
        <FloatingParticles />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        {/* Hero Section */}
        <motion.header
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16 pt-8"
          itemScope
          itemType="https://schema.org/WebPageElement"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 mb-6
                      bg-gradient-to-r from-blue-500/10 to-purple-500/10
                      border border-blue-500/30 rounded-full"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <TrendingUp size={18} className="text-blue-400" />
            </motion.div>
            <span className="text-blue-400 font-medium">
              {t('list.hero.badge') || 'آخرین اخبار و مقالات'}
            </span>
          </motion.div>

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6
                      bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent"
            itemProp="name"
          >
            {t('list.hero.title') || 'اخبار و مقالات فان تک'}
          </h1>

          {/* Description */}
          <p
            className="text-lg lg:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
            itemProp="description"
          >
            {t('list.hero.subtitle') || 'آخرین اخبار، مقالات و راهنماهای تخصصی درباره تجهیزات شهربازی، لیزرتگ، اتاق فرار و مراکز تفریحی'}
          </p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-8 mt-8"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{news.length}+</div>
              <div className="text-sm text-slate-500">{t('list.stats.articles') || 'مقاله'}</div>
            </div>
            <div className="w-px h-10 bg-slate-700" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {regularNews.filter(n => {
                  const now = new Date();
                  const date = n.created_at ? new Date(n.created_at) : null;
                  return date && (now - date) / (1000 * 60 * 60 * 24) < 30;
                }).length}
              </div>
              <div className="text-sm text-slate-500">{t('list.stats.thisMonth')}</div>
            </div>
            <div className="w-px h-10 bg-slate-700" />
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{t('list.stats.free')}</div>
              <div className="text-sm text-slate-500">{t('list.stats.study')}</div>
            </div>
          </motion.div>
        </motion.header>

        {/* Featured News */}
        <FeaturedCard article={featuredNews} locale={locale} t={t} />

        {/* Search & Filters */}
        <motion.section
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center 
                         justify-between p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl
                         border border-slate-700/50">
            {/* Search */}
            <div className={`relative flex-1 max-w-md transition-all duration-300
                           ${isSearchFocused ? 'ring-2 ring-blue-500/50' : ''} rounded-xl`}>
              <Search size={20} className={`absolute right-4 top-1/2 -translate-y-1/2 
                                          transition-colors duration-300
                                          ${isSearchFocused ? 'text-blue-400' : 'text-slate-500'}`} />
              <input
                type="text"
                placeholder={t('list.filters.searchPlaceholder') || 'جستجو در اخبار...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full pr-12 pl-4 py-3 bg-slate-900/80 rounded-xl
                          text-white placeholder:text-slate-500
                          border border-slate-700/50 focus:border-blue-500/50
                          focus:outline-none transition-all duration-300"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <Filter size={18} className="text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-slate-900/80 rounded-xl text-white
                          border border-slate-700/50 focus:border-blue-500/50
                          focus:outline-none transition-all duration-300 cursor-pointer"
              >
                <option value="newest">
                  {t('list.filters.sortOptions.newest')}
                </option>
                <option value="oldest">
                  {t('list.filters.sortOptions.oldest')}
                </option>
                <option value="popular">
                  {t('list.filters.sortOptions.popular')}
                </option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          {searchTerm && (
            <motion.p
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-slate-400 text-sm"
            >
              {t('list.filters.resultsCount', { count: filteredNews.length, term: searchTerm })}
            </motion.p>
          )}
        </motion.section>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
              {t('list.allNews') || 'همه اخبار'}
            </h2>
            <p className="text-slate-400">
              {t('list.allNewsDesc') || 'جدیدترین مقالات و اخبار تخصصی'}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-blue-400">
            <span className="text-sm">{regularNews.length} {t('list.stats.articles')}</span>
            <ChevronRight size={16} className={locale === 'fa' || locale === 'ar' ? 'rotate-180' : ''} />
          </div>
        </motion.div>

        {/* News Grid */}
        <motion.section
          variants={containerVariants}
          initial="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {regularNews.map((article, index) => (
              <NewsCard
                key={article.id}
                article={article}
                index={index}
                locale={locale}
                t={t}
              />
            ))}
          </AnimatePresence>
        </motion.section>

        {/* No Results */}
        {regularNews.length === 0 && searchTerm && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Search size={48} className="mx-auto text-slate-600 mb-4" />
            <h3 className="text-xl font-bold text-white">{t('list.empty.title')}</h3>
            <p className="text-slate-400">{t('list.empty.body')}</p>
          </motion.div>
        )}

        {/* SEO Section */}
        <SEOSection t={t} />

        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                "name": t('list.hero.title') || "اخبار و مقالات فان تک",
                "description": t('list.hero.subtitle') || "آخرین اخبار و مقالات تخصصی",
                "url": typeof window !== 'undefined' ? window.location.href : '',
                "publisher": {
                  "@type": "Organization",
                  "name": "فان تک",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://funtec.ir/logo.png"
                  }
                },
                "mainEntity": {
                  "@type": "ItemList",
                  "itemListElement": news.slice(0, 10).map((article, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "item": {
                      "@type": "NewsArticle",
                      "headline": article.title,
                      "description": article.excerpt,
                      "image": article.image,
                      "datePublished": article.created_at,
                      "url": `https://funtec.ir/${locale}/news/${article.slug || article.id}`
                    }
                  }))
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "خانه",
                    "item": "https://funtec.ir/fa"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "اخبار و مقالات",
                    "item": "https://funtec.ir/fa/news"
                  }
                ]
              }
            ])
          }}
        />
      </div>
    </main>
  )
}

export default News