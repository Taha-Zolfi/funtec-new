"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { FiMenu, FiX, FiChevronDown, FiHome, FiBox, FiFileText, FiInfo, FiMail } from 'react-icons/fi'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import './Navbar2.css'

const LANGUAGES = {
  fa: { name: 'فارسی', flag: '/faflag.webp' },
  en: { name: 'English', flag: '/enflag.webp' },
  ar: { name: 'العربية', flag: '/arflag.webp' },
}

const LANGUAGE_MODAL_TITLE = {
  fa: 'انتخاب زبان',
  en: 'Select Language',
  ar: 'اختر اللغة',
}

const UI = {
  fa: {
    nav: ['خانه', 'محصولات', 'اخبار', 'درباره ما', 'تماس'],
    menuAria: 'ناوبری اصلی',
    languageAria: 'تغییر زبان',
    openProducts: 'مشاهده محصولات',
    close: 'بستن',
    featuredTitle: 'محصولات برگزیده',
    viewAll: 'مشاهده همه محصولات',
  },
  en: {
    nav: ['Home', 'Products', 'News', 'About Us', 'Contact'],
    menuAria: 'Main navigation',
    languageAria: 'Change language',
    openProducts: 'Browse products',
    close: 'Close',
    featuredTitle: 'Featured Attractions',
    viewAll: 'View All Products',
  },
  ar: {
    nav: ['الرئيسية', 'المنتجات', 'الأخبار', 'من نحن', 'اتصل بنا'],
    menuAria: 'التنقل الرئيسي',
    languageAria: 'تغيير اللغة',
    openProducts: 'تصفح المنتجات',
    close: 'إغلاق',
    featuredTitle: 'المنتجات المميزة',
    viewAll: 'عرض جميع المنتجات',
  },
}

const FEATURED_PRODUCTS = [
  {
    slug: 'بسکتبال-شهربازی',
    image: '/bb1.webp',
    title: { fa: 'بسکتبال شهربازی', en: 'Basketball Arena', ar: 'كرة سلة الملاهي' },
  },
  {
    slug: 'لیزر-تگ',
    image: '/lasertag.webp',
    title: { fa: 'لیزر تگ', en: 'Laser Tag Pro', ar: 'ليزر تاغ' },
  },
  {
    slug: 'لیزر-ماز',
    image: '/lasermaze.webp',
    title: { fa: 'لیزر ماز', en: 'Laser Maze', ar: 'متاهة الليزر' },
  },
  {
    slug: 'حریم-وحشت',
    image: '/horrorzone.webp',
    title: { fa: 'حریم وحشت', en: 'Horror Zone', ar: 'حريم الرعب' },
  },
]

const Navbar2 = ({ locale = 'fa' }) => {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false)
  const [mobileProductsDropdownOpen, setMobileProductsDropdownOpen] = useState(false)
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false)

  const lastScrollY = useRef(0)
  const productsTimeoutRef = useRef(null)
  const languageTimeoutRef = useRef(null)
  const navRef = useRef(null)
  const languageDropdownRef = useRef(null)
  const languageButtonRef = useRef(null)
  const mobileToggleRef = useRef(null)
  const mobileCloseRef = useRef(null)
  const scrollFrameRef = useRef(0)

  const t = UI[locale] || UI.fa
  const isRtl = locale === 'fa' || locale === 'ar'
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight

  // Locale-prefixed href. `fa` is served from the bare path.
  const l = useCallback(
    (path) => (locale === 'fa' ? path : `/${locale}${path === '/' ? '' : path}`),
    [locale]
  )

  const featuredItems = useMemo(
    () =>
      FEATURED_PRODUCTS.map((product) => ({
        slug: product.slug,
        image: product.image,
        href: l(`/products/${product.slug}`),
        title: product.title[locale] || product.title.fa,
      })),
    [l, locale]
  )

  const navItems = [
    { label: t.nav[0], href: l('/'), icon: FiHome, match: '/' },
    { label: t.nav[1], href: l('/products'), icon: FiBox, hasDropdown: true, match: '/products' },
    { label: t.nav[2], href: l('/news'), icon: FiFileText, match: '/news' },
    { label: t.nav[3], href: l('/about'), icon: FiInfo, match: '/about' },
    { label: t.nav[4], href: l('/contact'), icon: FiMail, match: '/contact' },
  ]

  // Any surface that would be stranded if the bar slid away mid-interaction.
  const overlayOpen = mobileMenuOpen || productsDropdownOpen || languageDropdownOpen
  const overlayOpenRef = useRef(overlayOpen)
  useEffect(() => {
    overlayOpenRef.current = overlayOpen
  }, [overlayOpen])

  // Locale-independent route, so `/fa/news` and `/en/news` compare equal.
  const routePath = useMemo(() => {
    if (!pathname) return '/'
    const segments = pathname.split('/').filter(Boolean)
    if (segments.length && LANGUAGES[segments[0]]) segments.shift()
    return '/' + segments.join('/')
  }, [pathname])

  const isActive = (match) =>
    match === '/' ? routePath === '/' : routePath === match || routePath.startsWith(match + '/')

  const clearProductsTimeout = useCallback(() => {
    if (productsTimeoutRef.current) {
      clearTimeout(productsTimeoutRef.current)
      productsTimeoutRef.current = null
    }
  }, [])

  const clearLanguageTimeout = useCallback(() => {
    if (languageTimeoutRef.current) {
      clearTimeout(languageTimeoutRef.current)
      languageTimeoutRef.current = null
    }
  }, [])

  useEffect(
    () => () => {
      cancelAnimationFrame(scrollFrameRef.current)
      clearProductsTimeout()
      clearLanguageTimeout()
    },
    [clearProductsTimeout, clearLanguageTimeout]
  )

  // rAF-throttled, and never hides the bar while a menu owns the pointer.
  useEffect(() => {
    const handleScroll = () => {
      if (scrollFrameRef.current) return
      scrollFrameRef.current = requestAnimationFrame(() => {
        scrollFrameRef.current = 0
        const currentScrollY = window.scrollY

        if (currentScrollY <= 50) {
          setIsScrolled(false)
          setIsVisible(true)
          lastScrollY.current = currentScrollY
          return
        }

        setIsScrolled(true)
        const previousScrollY = lastScrollY.current
        lastScrollY.current = currentScrollY

        if (overlayOpenRef.current) return
        if (currentScrollY > previousScrollY && currentScrollY > 100) {
          setIsVisible(false)
        } else if (currentScrollY < previousScrollY) {
          setIsVisible(true)
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(scrollFrameRef.current)
    }
  }, [])

  // Lock scroll without letting the scrollbar's width shift the page.
  useEffect(() => {
    if (!mobileMenuOpen) return

    const { body } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    if (mobileMenuOpen) {
      mobileCloseRef.current?.focus()
    } else {
      setMobileProductsDropdownOpen(false)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handlePointerDown = (event) => {
      if (navRef.current?.contains(event.target)) return
      if (event.target.closest('.navbar2-mobile-menu')) return
      if (event.target.closest('.navbar2-mobile-toggle')) return
      setMobileMenuOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!languageDropdownOpen) return

    const handlePointerDown = (event) => {
      if (languageDropdownRef.current?.contains(event.target)) return
      if (event.target.closest('.navbar2-language-dropdown')) return
      if (event.target.closest('.language-dropdown-overlay')) return
      setLanguageDropdownOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [languageDropdownOpen])

  // Escape closes the topmost surface and returns focus to its trigger.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return

      if (languageDropdownOpen) {
        setLanguageDropdownOpen(false)
        languageButtonRef.current?.focus()
      } else if (productsDropdownOpen) {
        setProductsDropdownOpen(false)
      } else if (mobileMenuOpen) {
        setMobileMenuOpen(false)
        mobileToggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [languageDropdownOpen, productsDropdownOpen, mobileMenuOpen])

  // A navigation invalidates every open surface.
  useEffect(() => {
    setMobileMenuOpen(false)
    setProductsDropdownOpen(false)
    setLanguageDropdownOpen(false)
  }, [pathname])

  // Swap only the locale segment so the visitor keeps their current page.
  const getRedirectedPath = (newLocale) => {
    if (!pathname) return newLocale === 'fa' ? '/' : `/${newLocale}`

    const segments = pathname.split('/').filter(Boolean)
    if (segments.length && LANGUAGES[segments[0]]) {
      if (newLocale === 'fa') {
        segments.shift()
      } else {
        segments[0] = newLocale
      }
    } else if (newLocale !== 'fa') {
      segments.unshift(newLocale)
    }

    return '/' + segments.join('/')
  }

  const renderLanguageOptions = () =>
    Object.entries(LANGUAGES).map(([langCode, lang]) => {
      const isCurrentLocale = langCode === locale
      return (
        <Link
          key={langCode}
          href={getRedirectedPath(langCode)}
          className={`language-dropdown-item ${isCurrentLocale ? 'active' : ''}`}
          onClick={() => setLanguageDropdownOpen(false)}
        >
          <div className="language-item-flag">
            <Image
              src={lang.flag}
              alt={lang.name}
              width={32}
              height={24}
              className="language-flag-small"
            />
          </div>
          <div className="language-item-info">
            <span className="language-name">{lang.name}</span>
            {isCurrentLocale && (
              <span className="language-check">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </div>
        </Link>
      )
    })

  const renderNavItems = (isMobileNav = false) =>
    navItems.map((item) => {
      const IconComponent = item.icon
      const active = isActive(item.match)
      const linkClassName = [
        isMobileNav ? 'mobile-nav-item-card' : 'navbar2-link',
        item.hasDropdown && !isMobileNav ? 'navbar2-link-with-dropdown' : '',
        active ? 'is-active' : '',
      ]
        .filter(Boolean)
        .join(' ')

      if (item.hasDropdown && isMobileNav) {
        return (
          <div key={item.href} className={`mobile-nav-item-card ${active ? 'is-active' : ''}`}>
            <button
              type="button"
              className="mobile-nav-card-button"
              onClick={() => setMobileProductsDropdownOpen((open) => !open)}
              aria-expanded={mobileProductsDropdownOpen}
            >
              <div className="mobile-nav-card-content">
                <div className="mobile-nav-icon-wrapper">
                  <IconComponent className="mobile-nav-icon" />
                </div>
                <div className="mobile-nav-text">
                  <span className="mobile-nav-label">{item.label}</span>
                  <span className="mobile-nav-subtitle">
                    {mobileProductsDropdownOpen ? t.close : t.openProducts}
                  </span>
                </div>
                <FiChevronDown
                  className={`mobile-nav-arrow ${mobileProductsDropdownOpen ? 'rotated' : ''}`}
                />
              </div>
            </button>

            {mobileProductsDropdownOpen && (
              <div className="mobile-featured-dropdown">
                <div className="mobile-featured-grid">
                  {featuredItems.map((product) => (
                    <Link
                      key={product.slug}
                      href={product.href}
                      className="mobile-featured-card"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 45vw, 160px"
                        className="mobile-featured-img"
                      />
                      <div className="mobile-featured-overlay" />
                      <div className="mobile-featured-content">
                        <h4 className="mobile-featured-title">{product.title}</h4>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  href={l('/products')}
                  className="mobile-featured-viewall"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{t.viewAll}</span>
                  <ArrowIcon size={16} />
                </Link>
              </div>
            )}
          </div>
        )
      }

      if (item.hasDropdown) {
        return (
          <div
            key={item.href}
            className="navbar2-dropdown-wrapper"
            onMouseEnter={() => {
              clearProductsTimeout()
              setProductsDropdownOpen(true)
            }}
            onMouseLeave={() => {
              productsTimeoutRef.current = setTimeout(() => setProductsDropdownOpen(false), 200)
            }}
            onFocus={() => {
              clearProductsTimeout()
              setProductsDropdownOpen(true)
            }}
            onBlur={(event) => {
              if (event.currentTarget.contains(event.relatedTarget)) return
              setProductsDropdownOpen(false)
            }}
          >
            <Link
              href={item.href}
              className={linkClassName}
              aria-haspopup="true"
              aria-expanded={productsDropdownOpen}
              aria-current={active ? 'page' : undefined}
            >
              {item.label}
              <FiChevronDown
                className={`dropdown-icon ${productsDropdownOpen ? 'rotated' : ''}`}
              />
            </Link>

            {productsDropdownOpen && (
              <div className="navbar2-featured-dropdown" role="menu" aria-label={item.label}>
                <div className="featured-dropdown-header">
                  <h3 className="featured-dropdown-title">{t.featuredTitle}</h3>
                  <Link
                    href={l('/products')}
                    className="featured-dropdown-viewall"
                    onClick={() => setProductsDropdownOpen(false)}
                  >
                    <span>{t.viewAll}</span>
                    <ArrowIcon size={16} className="featured-viewall-arrow" />
                  </Link>
                </div>

                <div className="featured-cards-grid">
                  {featuredItems.map((product) => {
                    const isCurrentRoute = isActive('/products/' + product.slug)
                    return (
                      <Link
                        key={product.slug}
                        href={product.href}
                        className={`featured-card ${isCurrentRoute ? 'is-active' : ''}`}
                        onClick={() => setProductsDropdownOpen(false)}
                      >
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="(max-width: 1200px) 25vw, 260px"
                          priority
                          className="featured-card-img"
                        />
                        <div className="featured-card-overlay" />
                        <div className="featured-card-content">
                          <h4 className="featured-card-title">{product.title}</h4>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )
      }

      return (
        <Link
          key={item.href}
          href={item.href}
          className={linkClassName}
          aria-current={active ? 'page' : undefined}
          onClick={() => setMobileMenuOpen(false)}
        >
          {isMobileNav ? (
            <div className="mobile-nav-card-content">
              <div className="mobile-nav-icon-wrapper">
                <IconComponent className="mobile-nav-icon" />
              </div>
              <div className="mobile-nav-text">
                <span className="mobile-nav-label">{item.label}</span>
              </div>
              <div className="mobile-nav-arrow" aria-hidden="true">→</div>
            </div>
          ) : (
            item.label
          )}
        </Link>
      )
    })

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="navbar2-mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <nav
        ref={navRef}
        aria-label={t.menuAria}
        className={`navbar2 ${isScrolled ? 'scrolled' : ''} ${isVisible ? 'visible' : 'hidden'}`}
      >
        <div className="navbar2-gradient" />

        <div className="navbar2-container">
          <div
            ref={languageDropdownRef}
            className="navbar2-language-switcher"
            onMouseEnter={() => {
              if (window.matchMedia('(min-width: 769px)').matches) {
                clearLanguageTimeout()
                setLanguageDropdownOpen(true)
              }
            }}
            onMouseLeave={() => {
              if (window.matchMedia('(min-width: 769px)').matches) {
                languageTimeoutRef.current = setTimeout(
                  () => setLanguageDropdownOpen(false),
                  250
                )
              }
            }}
            onFocus={() => setLanguageDropdownOpen(true)}
            onBlur={(event) => {
              if (event.currentTarget.contains(event.relatedTarget)) return
              if (event.relatedTarget?.closest?.('.navbar2-language-dropdown')) return
              setLanguageDropdownOpen(false)
            }}
          >
            <button
              ref={languageButtonRef}
              type="button"
              className="navbar2-language-button"
              onClick={() => setLanguageDropdownOpen((open) => !open)}
              aria-label={t.languageAria}
              aria-haspopup="true"
              aria-expanded={languageDropdownOpen}
              aria-controls="navbar2-language-menu"
            >
              <Image
                src={LANGUAGES[locale]?.flag || '/faflag.webp'}
                alt={LANGUAGES[locale]?.name || 'Language'}
                width={28}
                height={20}
                className="language-flag-icon"
              />
            </button>

            {languageDropdownOpen && (
              <div
                id="navbar2-language-menu"
                className="navbar2-language-dropdown desktop"
              >
                <div className="language-dropdown-content">
                  {renderLanguageOptions()}
                </div>
              </div>
            )}
          </div>

          <div className="navbar2-menu navbar2-menu-desktop">
            {renderNavItems(false)}
          </div>

          <Link href={l('/')} className="navbar2-logo" aria-label="FunTec">
            <Image src="/logow.webp" alt="FunTec" width={60} height={30} priority />
          </Link>

          <button
            ref={mobileToggleRef}
            type="button"
            className="navbar2-mobile-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={t.menuAria}
            aria-expanded={mobileMenuOpen}
            aria-controls="navbar2-mobile-menu"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="navbar2-mobile-menu" className="navbar2-mobile-menu active">
          <div className="mobile-menu-header">
            <div className="mobile-menu-logo">
              <Image src="/logow.webp" alt="FunTec" width={80} height={40} priority />
            </div>
            <button
              ref={mobileCloseRef}
              type="button"
              className="mobile-menu-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={t.close}
            >
              <FiX size={28} />
            </button>
          </div>

          <div className="mobile-menu-content">{renderNavItems(true)}</div>
        </div>
      )}

      {languageDropdownOpen && (
        <>
          <div
            className="language-dropdown-overlay"
            onClick={() => setLanguageDropdownOpen(false)}
          />
          <div className="navbar2-language-dropdown mobile">
            <div className="language-dropdown-header">
              <h3 className="language-dropdown-title">
                {LANGUAGE_MODAL_TITLE[locale] || LANGUAGE_MODAL_TITLE.fa}
              </h3>
              <button
                type="button"
                className="language-dropdown-close"
                onClick={() => setLanguageDropdownOpen(false)}
                aria-label={t.close}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="language-dropdown-content">
              {renderLanguageOptions()}
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Navbar2
