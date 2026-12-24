"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from 'react-dom';
import { useRouter } from "next/navigation";
import { Phone, ChevronLeft, ChevronRight, Home, X, Eye, Rocket, CheckCircle, Package, Factory, Wrench, ShieldCheck, Wallet, MessageCircle, Truck } from "lucide-react";
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import "./ProductDetail.css";
import Loading from '../../components/Loading';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';
import { videoPosterUrl } from '@/lib/staticContent';

const PLACEHOLDER_IMAGE = "https://via.placeholder.com/1200x900?text=No+Image";



const GalleryModal = ({ images = [], initialIndex = 0, onClose }) => {
  const { t, i18n } = useTranslation('products');
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const direction = typeof i18n?.dir === 'function' ? i18n.dir() : (['fa', 'ar', 'ur', 'he'].includes(i18n?.language) ? 'rtl' : 'ltr');
  const isRTL = direction === 'rtl';

  const galleryImages = useMemo(() => {
    if (!images || images.length === 0) {
      return [PLACEHOLDER_IMAGE];
    }
    return images;
  }, [images]);

  const totalImages = galleryImages.length;

  const clampIndex = useCallback(
    (index) => {
      if (totalImages === 0) return 0;
      const normalized = ((index % totalImages) + totalImages) % totalImages;
      return normalized;
    },
    [totalImages]
  );

  const goTo = useCallback(
    (index) => {
      if (totalImages === 0) return;
      const normalized = clampIndex(index);
      setIsImageLoaded(false);
      setCurrentIndex(normalized);
    },
    [clampIndex, totalImages]
  );

  const showNext = useCallback(() => {
    goTo(currentIndex + 1);
  }, [currentIndex, goTo]);

  const showPrev = useCallback(() => {
    goTo(currentIndex - 1);
  }, [currentIndex, goTo]);

  useEffect(() => {
    goTo(initialIndex);
  }, [initialIndex, goTo]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        showNext();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, showNext, showPrev]);

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0]?.clientX - touchStartX.current;
    const SWIPE_THRESHOLD = 40;
    if (deltaX > SWIPE_THRESHOLD) {
      showPrev();
    } else if (deltaX < -SWIPE_THRESHOLD) {
      showNext();
    }
    touchStartX.current = null;
  };

  const activeImage = galleryImages[currentIndex] || PLACEHOLDER_IMAGE;
  const hasMultipleImages = totalImages > 1;

  return createPortal(
    <motion.div
      className="productdetail2-gallery-modal-overlay"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={handleOverlayClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <motion.div
        className={`productdetail2-gallery-modal ${isRTL ? 'rtl' : 'ltr'}`}
        role="dialog"
        aria-modal="true"
        aria-label={t('detail.galleryModal.dialogAriaLabel') || 'گالری تصاویر محصول'}
        tabIndex={-1}
        ref={dialogRef}
        dir={direction}
        initial={{ scale: 1, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="productdetail2-gallery-modal-close"
          onClick={onClose}
          aria-label={t('detail.galleryModal.closeAriaLabel') || 'بستن گالری تصاویر'}
        >
          <X size={28} />
        </button>

        <div className="productdetail2-gallery-modal-stage">
          {hasMultipleImages && (
            <>
              <button
                type="button"
                className="productdetail2-gallery-modal-nav prev"
                onClick={showPrev}
                aria-label={t('detail.galleryModal.prevAriaLabel') || 'تصویر قبلی'}
              >
                <ChevronRight size={36} />
              </button>
              <button
                type="button"
                className="productdetail2-gallery-modal-nav next"
                onClick={showNext}
                aria-label={t('detail.galleryModal.nextAriaLabel') || 'تصویر بعدی'}
              >
                <ChevronLeft size={36} />
              </button>
            </>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeImage}
              className="productdetail2-gallery-modal-image-frame"
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <Image
                src={activeImage}
                alt={t('detail.galleryModal.imageAlt', { index: currentIndex + 1 }) || 'تصویر محصول'}
                fill
                sizes="(max-width: 768px) 90vw, 70vw"
                className={`productdetail2-gallery-modal-image ${isImageLoaded ? 'loaded' : ''}`}
                onLoadingComplete={() => setIsImageLoaded(true)}
                onError={(event) => {
                  if (event?.currentTarget?.src !== PLACEHOLDER_IMAGE) {
                    event.currentTarget.src = PLACEHOLDER_IMAGE;
                  }
                }}
                unoptimized
                priority
              />
            </motion.div>
          </AnimatePresence>

          {!isImageLoaded && (
            <div className="productdetail2-gallery-modal-loader">
              <span className="productdetail2-gallery-modal-spinner" />
            </div>
          )}

          <div className="productdetail2-gallery-modal-counter">
            {currentIndex + 1} / {totalImages}
          </div>
        </div>

        {hasMultipleImages && (
          <div className="productdetail2-gallery-modal-thumbnails">
            {galleryImages.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                className={`productdetail2-gallery-modal-thumbnail ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => goTo(idx)}
                aria-label={t('detail.galleryModal.thumbnailAlt', { index: idx + 1 }) || `تصویر ${idx + 1}`}
              >
                <img src={img} alt={t('detail.galleryModal.thumbnailAlt', { index: idx + 1 }) || `تصویر ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>,
    document.body
  );
};

// --- Main Component ---
const ProductDetail = ({ product: initialProduct, locale = 'fa' }) => {
  const { t } = useTranslation('products');
  const router = useRouter();
  const [product, setProduct] = useState(initialProduct);
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);

  const translatedProduct = useMemo(() => {
    if (!product) return null;
    const translation = product.translations?.[locale] || product.translations?.['fa'] || {};
    const features = Array.isArray(translation.features)
      ? translation.features
      : typeof translation.features === 'string'
        ? translation.features.split(',').map(item => item.trim()).filter(Boolean)
        : [];
    const specifications = Array.isArray(translation.specifications)
      ? translation.specifications
      : typeof translation.specifications === 'string'
        ? translation.specifications.split(',').map(item => item.trim()).filter(Boolean)
        : [];

    return {
      ...product,
      ...translation,
      features,
      specifications,
    };
  }, [product, locale]);

  useEffect(() => {
    setIsMounted(true);

    // Save scroll position when leaving page
    const saveScrollPosition = () => {
      sessionStorage.setItem('productDetailScrollPosition', window.scrollY);
    };

    // Restore scroll position when entering page
    const restoreScrollPosition = () => {
      const savedPosition = sessionStorage.getItem('productDetailScrollPosition');
      if (savedPosition) {
        setTimeout(() => {
          window.scrollTo(0, parseInt(savedPosition));
        }, 100);
      }
    };

    window.addEventListener('beforeunload', saveScrollPosition);
    restoreScrollPosition();

    return () => {
      setIsMounted(false);
      window.removeEventListener('beforeunload', saveScrollPosition);
    };
  });

  const getCurrentImage = useCallback(() => (product?.images?.[activeImageIndex]) || PLACEHOLDER_IMAGE, [product, activeImageIndex]);
  const nextImage = useCallback(() => product && setActiveImageIndex(p => (p + 1) % product.images.length), [product]);
  const prevImage = useCallback(() => product && setActiveImageIndex(p => (p === 0 ? product.images.length - 1 : p - 1)), [product]);

  const openGalleryModal = (index) => {
    setActiveImageIndex(index);
    setIsGalleryModalOpen(true);
  };

  if (!isMounted) return <Loading />;
  if (!product || !translatedProduct) {
    return (
      <div className="productdetail2-container">
        <div className="productdetail2-not-found">
          <div className="productdetail2-not-found-content">
            <h2>{t('detail.notFound.title')}</h2>
            <p>{t('detail.notFound.body')}</p>
            <button onClick={() => router.push(`/${locale}/products`)} className="productdetail2-back-home-btn">
              <Home className="productdetail2-icon" />
              <span>{t('detail.notFound.button')}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const siteUrl = 'https://funtec.ir';
  const productUrl = typeof window !== 'undefined'
    ? window.location.href
    : `${siteUrl}/${locale}/products/${product.slug || product.id}`;

  // ساخت URL کامل برای تصاویر
  const productImages = product.images && product.images.length > 0
    ? product.images.map(img => img.startsWith('http') ? img : `${siteUrl}${img}`)
    : [`${siteUrl}/logo.png`];

  // Breadcrumb Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: locale === 'fa' ? 'فان تک (خانه)' : locale === 'en' ? 'Home' : 'الرئيسية',
        item: `${siteUrl}/${locale}`
      },
      {
        '@type': 'ListItem',
        position: 2,
        // استراتژی سئو: استفاده از کلمه کلیدی اصلی به جای کلمه عمومی "محصولات"
        name: locale === 'fa' ? 'خرید تجهیزات شهربازی' : locale === 'en' ? 'Buy Amusement Equipment' : 'شراء معدات الملاهي',
        item: `${siteUrl}/${locale}/products`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: translatedProduct.name,
        item: productUrl
      }
    ]
  };

  // Product Schema بهبود یافته
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: translatedProduct.name,
    description: translatedProduct.short_description || translatedProduct.full_description || translatedProduct.name,
    image: productImages,
    sku: product.id.toString(),
    mpn: product.id.toString(),
    brand: {
      '@type': 'Brand',
      name: 'فان تک',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`
      }
    },
    manufacturer: {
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
    offers: {
      '@type': 'Offer',
      priceCurrency: locale === 'fa' ? 'IRR' : locale === 'en' ? 'USD' : 'AED',
      availability: 'https://schema.org/InStock',
      url: productUrl,
      seller: {
        '@type': 'Organization',
        name: 'فان تک',
        url: siteUrl
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': productUrl
    },
    ...(translatedProduct.features?.length > 0 && {
      featureList: translatedProduct.features,
      additionalProperty: translatedProduct.features.map((feature, index) => ({
        '@type': 'PropertyValue',
        name: 'Feature',
        value: feature
      }))
    }),
    ...(translatedProduct.specifications?.length > 0 && {
      additionalProperty: [
        ...(translatedProduct.features?.map((feature, index) => ({
          '@type': 'PropertyValue',
          name: 'Feature',
          value: feature
        })) || []),
        ...translatedProduct.specifications.map((spec, index) => ({
          '@type': 'PropertyValue',
          name: 'Specification',
          value: spec
        }))
      ]
    }),
    category: locale === 'fa' ? 'تجهیزات شهربازی' : locale === 'en' ? 'Amusement Park Equipment' : 'معدات الملاهي',
    inLanguage: locale === 'fa' ? 'fa-IR' : locale === 'en' ? 'en-US' : 'ar-AE',
  };

  return (
    <div className={`productdetail2-container lang-${locale}`} itemScope itemType="https://schema.org/Product">
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Product Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <AnimatePresence>
        {showPhoneModal && <PhoneModal onClose={() => setShowPhoneModal(false)} locale={locale} themeColor={product.extra?.color || '#ffb300'} />}
        {isGalleryModalOpen && <GalleryModal images={product.images} initialIndex={activeImageIndex} onClose={() => setIsGalleryModalOpen(false)} />}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="productdetail2-hero">
        <div className="productdetail2-hero-background">
          {product.background_video ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={videoPosterUrl(product.background_video)}
              className="productdetail2-hero-bg-video"
              key={product.background_video}
            >
              <source src={product.background_video} type="video/mp4" />
            </video>
          ) : (
            <img
              src={getCurrentImage()}
              alt={translatedProduct.name ? `${translatedProduct.name} - خرید و راه‌اندازی تجهیزات شهربازی حرفه‌ای با نصب و پشتیبانی کامل | فان‌تک` : 'تجهیزات شهربازی حرفه‌ای'}
              className="productdetail2-hero-bg-image"
              onError={(e) => { e.target.src = PLACEHOLDER_IMAGE; }}
            />
          )}
          <div className="productdetail2-hero-overlay"></div>
        </div>
        <div className="productdetail2-hero-content">
          <div className="productdetail2-hero-info">
            <h1 className="productdetail2-hero-title" itemProp="name">
              {translatedProduct.name || t('detail.hero.loadingTitle')}
            </h1>
            <p className="productdetail2-hero-description" itemProp="description">
              {translatedProduct.short_description}
            </p>
            <div className="productdetail2-hero-cta">
              <button className="productdetail2-cta-btn primary" onClick={() => setShowPhoneModal(true)}>
                <Phone className="productdetail2-icon" />
                <span>{t('detail.hero.contactButton')}</span>
              </button>
              <Link href={`/${locale}/catalogue`} className="productdetail2-cta-btn secondary">
                <Eye className="productdetail2-icon" />
                <span>{t('detail.viewCatalog') || 'مشاهده کاتالوگ'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Section - Redesigned */}
      <section className="productdetail2-gallery-section">
        <div className="productdetail2-gallery-wrapper">
          {/* Main Image Display */}
          <div className="productdetail2-gallery-main-display">
            <div className="productdetail2-main-image-wrapper">
              <button
                className="productdetail2-main-image-button"
                onClick={() => openGalleryModal(activeImageIndex)}
                aria-label="بزرگنمایی تصویر"
              >
                <div className="productdetail2-image-overlay">
                  <span className="productdetail2-zoom-hint">برای بزرگنمایی کلیک کنید</span>
                </div>
                <Image
                  src={getCurrentImage()}
                  alt={translatedProduct.name ? `${translatedProduct.name} - تصویر اصلی محصول با کیفیت بالا | فان‌تک` : 'تصویر محصول تجهیزات شهربازی'}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 85vw"
                  className="productdetail2-main-image"
                  priority
                  unoptimized
                />
              </button>

              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    className="productdetail2-gallery-arrow productdetail2-gallery-arrow-prev"
                    onClick={prevImage}
                    aria-label="تصویر قبلی"
                  >
                    <ChevronRight className="productdetail2-icon" size={28} />
                  </button>
                  <button
                    className="productdetail2-gallery-arrow productdetail2-gallery-arrow-next"
                    onClick={nextImage}
                    aria-label="تصویر بعدی"
                  >
                    <ChevronLeft className="productdetail2-icon" size={28} />
                  </button>

                  {/* Image Counter Badge */}
                  <div className="productdetail2-image-counter-badge">
                    <span className="productdetail2-counter-current">{activeImageIndex + 1}</span>
                    <span className="productdetail2-counter-separator">/</span>
                    <span className="productdetail2-counter-total">{product.images.length}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Thumbnails Strip */}
          {product.images.length > 1 && (
            <div className="productdetail2-thumbnails-strip">
              <div className="productdetail2-thumbnails-container">
                {product.images.map((image, idx) => (
                  <button
                    key={idx}
                    className={`productdetail2-thumbnail-item ${idx === activeImageIndex ? 'active' : ''}`}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`تصویر ${idx + 1}`}
                  >
                    <div className="productdetail2-thumbnail-overlay"></div>
                    <Image
                      src={image}
                      alt={translatedProduct.name ? `${translatedProduct.name} - تصویر ${idx + 1} از گالری محصول | فان‌تک` : `تصویر ${idx + 1} محصول`}
                      fill
                      sizes="(max-width: 768px) 100px, 140px"
                      className="productdetail2-thumbnail-image"
                      loading="lazy"
                      unoptimized
                    />
                    {idx === activeImageIndex && (
                      <div className="productdetail2-thumbnail-indicator"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Product Details Section */}
      <section className="productdetail2-details-section">
        <div className="productdetail2-details-wrapper">
          {translatedProduct.features?.length > 0 && (
            <div className="productdetail2-features-box">
              <h3 className="productdetail2-section-title">{t('detail.featuresTitle')}</h3>
              <ul className="productdetail2-features-list">
                {translatedProduct.features.map((f, i) => (
                  <li key={i} className="productdetail2-feature-item">{f}</li>
                ))}
              </ul>
            </div>
          )}

          <div
            className="productdetail2-description-box"
            dangerouslySetInnerHTML={{ __html: translatedProduct.full_description || t('detail.noFullDescription') }}
          />

          {translatedProduct.specifications?.length > 0 && (
            <div className="productdetail2-specs-box">
              <h3 className="productdetail2-section-title">{t('detail.specsTitle')}</h3>
              <div className="productdetail2-specs-grid">
                {translatedProduct.specifications.map((spec, index) => (
                  <div key={index} className="productdetail2-spec-item">
                    <div className="productdetail2-spec-value">{spec}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SEO Rich Content - FAQ Section */}
          <div className="productdetail2-seo-faq-box" itemScope itemType="https://schema.org/FAQPage">
            <h3 className="productdetail2-section-title">{t('detail.seo.faq.title') || 'سوالات متداول'}</h3>
            <div className="productdetail2-faq-list">
              <div className="productdetail2-faq-item" itemScope itemType="https://schema.org/Question">
                <h4 className="productdetail2-faq-question" itemProp="name">
                  {t('detail.seo.faq.q1.question') || `قیمت ${translatedProduct.name} چقدر است؟`}
                </h4>
                <div className="productdetail2-faq-answer" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                  <div itemProp="text">
                    {t('detail.seo.faq.q1.answer') || `قیمت ${translatedProduct.name} به عوامل مختلفی بستگی دارد. برای دریافت قیمت دقیق و مشاوره رایگان، با ما تماس بگیرید. ما بهترین قیمت را با گارانتی معتبر ارائه می‌دهیم.`}
                  </div>
                </div>
              </div>

              <div className="productdetail2-faq-item" itemScope itemType="https://schema.org/Question">
                <h4 className="productdetail2-faq-question" itemProp="name">
                  {t('detail.seo.faq.q2.question') || `نحوه راه‌اندازی ${translatedProduct.name} چگونه است؟`}
                </h4>
                <div className="productdetail2-faq-answer" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                  <div itemProp="text">
                    {t('detail.seo.faq.q2.answer') || `تیم متخصص ما تمام مراحل نصب و راه‌اندازی ${translatedProduct.name} را انجام می‌دهد. ما آموزش کامل، پشتیبانی فنی و خدمات پس از فروش ارائه می‌دهیم.`}
                  </div>
                </div>
              </div>

              <div className="productdetail2-faq-item" itemScope itemType="https://schema.org/Question">
                <h4 className="productdetail2-faq-question" itemProp="name">
                  {t('detail.seo.faq.q3.question') || `گارانتی ${translatedProduct.name} چقدر است؟`}
                </h4>
                <div className="productdetail2-faq-answer" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                  <div itemProp="text">
                    {t('detail.seo.faq.q3.answer') || `تمام محصولات ما دارای گارانتی معتبر و خدمات پس از فروش 1 ساله هستند. ما تعهد کامل به کیفیت محصولات و رضایت مشتری داریم.`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEO Rich Content - Why Choose Us */}
          <div className="productdetail2-seo-benefits-box">
            <h3 className="productdetail2-section-title">{t('detail.seo.benefits.title') || 'چرا فان‌تک را انتخاب کنید؟'}</h3>
            <div className="productdetail2-benefits-grid">
              {[
                { Icon: Factory, accent: 'amber', title: t('detail.seo.benefits.manufacturing.title') || 'تولید داخلی', text: t('detail.seo.benefits.manufacturing.text') || 'تولید مستقیم با کنترل کیفیت کامل و قیمت رقابتی' },
                { Icon: Wrench, accent: 'cyan', title: t('detail.seo.benefits.service.title') || 'خدمات کامل', text: t('detail.seo.benefits.service.text') || 'نصب، راه‌اندازی، آموزش و پشتیبانی فنی 24/7' },
                { Icon: ShieldCheck, accent: 'amber', title: t('detail.seo.benefits.warranty.title') || 'گارانتی معتبر', text: t('detail.seo.benefits.warranty.text') || 'گارانتی رسمی و خدمات پس از فروش 1 ساله' },
                { Icon: Wallet, accent: 'cyan', title: t('detail.seo.benefits.price.title') || 'بهترین قیمت', text: t('detail.seo.benefits.price.text') || 'قیمت رقابتی با امکان پرداخت اقساطی' },
                { Icon: MessageCircle, accent: 'amber', title: t('detail.seo.benefits.consultation.title') || 'مشاوره رایگان', text: t('detail.seo.benefits.consultation.text') || 'مشاوره تخصصی و رایگان برای انتخاب بهترین تجهیزات مناسب کسب‌وکار شما' },
                { Icon: Truck, accent: 'cyan', title: t('detail.seo.benefits.delivery.title') || 'تحویل سریع', text: t('detail.seo.benefits.delivery.text') || 'ارسال سریع و به‌موقع محصولات به سراسر کشور با تضمین سلامت کالا' },
              ].map(({ Icon, accent, title, text }, i) => (
                <div key={i} className={`productdetail2-benefit-item accent-${accent}`}>
                  <div className="productdetail2-benefit-icon">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SEO Rich Content - Related Keywords */}
          <div className="productdetail2-seo-keywords-box">
            <h3 className="productdetail2-section-title">{t('detail.seo.keywords.title') || 'کلمات کلیدی مرتبط'}</h3>
            <div className="productdetail2-keywords-content">
              <p>
                {t('detail.seo.keywords.content') || `خرید ${translatedProduct.name}، فروش ${translatedProduct.name}، قیمت ${translatedProduct.name}، راه‌اندازی ${translatedProduct.name}، نصب ${translatedProduct.name}، تجهیزات ${translatedProduct.name}، ${translatedProduct.name} حرفه‌ای، ${translatedProduct.name} با کیفیت، گارانتی ${translatedProduct.name}، خدمات ${translatedProduct.name}، شهربازی سرپوشیده، تجهیزات شهربازی، لیزرتگ، لیزرماز، اتاق فرار، حریم وحشت، خانه وحشت، تونل وحشت، تجهیزات لیزرتگ، سیستم لیزرتگ، اتاق لیزرماز، بازی لیزرماز، طراحی اتاق فرار، سناریو اتاق فرار، تجهیزات اتاق فرار، راه‌اندازی اتاق فرار، تجهیزات حریم وحشت، طراحی حریم وحشت، وسایل شهربازی سرپوشیده، پارک بازی سرپوشیده، مرکز تفریحی سرپوشیده، دستگاه‌های شهربازی، خرید تجهیزات شهربازی، فروش تجهیزات شهربازی، قیمت تجهیزات شهربازی، نصب تجهیزات شهربازی، راه‌اندازی شهربازی، تجهیز مرکز تفریحی، بازی تعاملی، سرگرمی خانوادگی، تیم بیلدینگ، بازی گروهی، چالش تیمی، کافه گیم، تجهیزات کافه گیم، استاندارد بین‌المللی، ایمنی`}
              </p>
            </div>
          </div>

          {/* Final CTA */}
          <section className="productdetail2-final-cta-modern">
            <div className="productdetail2-cta-box">
              <div className="productdetail2-cta-inner">
                <div className="productdetail2-cta-badge">
                  <Rocket size={24} strokeWidth={1.8} />
                </div>

                <h2 className="productdetail2-cta-title">
                  {t('detail.seo.cta.title') || 'آماده شروع هستید؟'}
                </h2>

                <p className="productdetail2-cta-text">
                  {t('detail.seo.cta.description') || 'برای دریافت مشاوره رایگان، قیمت و اطلاعات بیشتر در مورد این محصول، با ما تماس بگیرید.'}
                </p>

                <div className="productdetail2-cta-chips">
                  {['مشاوره رایگان', 'گارانتی معتبر', 'نصب در محل', 'ارسال سراسری'].map((text, i) => (
                    <div key={i} className="productdetail2-cta-chip">
                      <CheckCircle size={16} strokeWidth={2} />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>

                <div className="productdetail2-cta-actions">
                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className="productdetail2-cta-btn primary"
                  >
                    <Phone className="productdetail2-icon" />
                    <span>{t('detail.hero.contactButton') || 'تماس با ما'}</span>
                  </button>
                  <Link
                    href={`/${locale}/catalogue`}
                    className="productdetail2-cta-btn secondary"
                  >
                    <Package className="productdetail2-icon" />
                    <span>{t('detail.viewCatalog') || 'مشاهده کاتالوگ'}</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
