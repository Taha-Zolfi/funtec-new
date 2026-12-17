"use client"

import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Script from 'next/script'
import { getUrl, siteUrl } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { FaMapMarkerAlt, FaTelegram, FaInstagram, FaPhone, FaHeadset, FaUsers, FaBuilding, FaChevronLeft, FaEnvelope } from 'react-icons/fa'
import './ContactPage.css'

const iconMap = {
  FaMapMarkerAlt, FaTelegram, FaInstagram, FaPhone, FaHeadset, FaUsers, FaBuilding,
}

const ContactPage = ({ locale = 'fa' }) => {
  const { t } = useTranslation('contact')
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  const departments = t('departments', { returnObjects: true }) || []
  const socialLinks = t('socialLinks', { returnObjects: true }) || []
  const addresses = t('addresses', { returnObjects: true }) || []

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            entry.target.classList.add('section-visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": locale === 'fa' ? 'تماس با فان‌تک' : locale === 'en' ? 'Contact FunTec' : 'اتصل بفانتك',
    "description": locale === 'fa'
      ? 'تماس با فان‌تک - تولید کننده و سازنده تجهیزات شهربازی'
      : locale === 'en'
        ? 'Contact FunTec - Manufacturer and builder of amusement park equipment'
        : 'اتصل بفانتك - مصنع ومنشئ معدات حدائق الملاهي',
    "url": siteUrl + getUrl(locale, '/contact'),
    "mainEntity": {
      "@type": "Organization",
      "name": "فان‌تک | FunTec",
      "url": "https://funtec.ir",
      "logo": "https://funtec.ir/logo.png",
      ...(departments.length > 0 && {
        "contactPoint": departments
          .filter(dept => dept.phones && dept.phones.length > 0)
          .map((dept) => ({
            "@type": "ContactPoint",
            "contactType": dept.title,
            "telephone": dept.phones[0]?.replace(/\s/g, ''),
            "availableLanguage": ["Persian", "English", "Arabic"]
          }))
      }),
      ...(addresses.length > 0 && {
        "address": addresses.map(addr => ({
          "@type": "PostalAddress",
          "name": addr.title,
          "streetAddress": addr.text,
          "addressLocality": "Tehran",
          "addressCountry": "IR"
        }))
      }),
      ...(socialLinks.length > 0 && {
        "sameAs": socialLinks.map(link => link.href)
      })
    }
  }

  return (
    <div className="contact-page">
      <Script
        id="contact-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Background Decor */}
      <div className="contact-page-glow p-glow-1"></div>
      <div className="contact-page-glow p-glow-2"></div>
      <div className="contact-page-glow p-glow-3"></div>

      <section className="contact-section" ref={sectionRef} id="contact">
        <div className="contact-container">
          {/* Hero Section */}
          <motion.div
            className="contact-hero"
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="contact-hero-badge"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <FaPhone size={16} />
              <span>{t('mainTitle')}</span>
            </motion.div>
            <h1 className="contact-hero-title">{t('mainTitle')}</h1>
            <p className="contact-hero-subtitle">
              {t('subtitle')}
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="contact-main-grid">
            {/* Departments Section */}
            <div className="contact-depts-section">
              <motion.div
                className="section-label"
                initial={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="label-line"></div>
                <span>{t('departmentsTitle')}</span>
              </motion.div>

              <div className="depts-stack">
                {departments.map((dept, index) => {
                  const Icon = iconMap[dept.icon]
                  return (
                    <motion.div
                      key={index}
                      className={`contact-page-card dept-card ${dept.phones.length > 3 ? 'wide-dept' : ''}`}
                      initial={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="card-top">
                        <div className="dept-icon-box">
                          {Icon && <Icon />}
                        </div>
                        <h3>{dept.title}</h3>
                      </div>

                      <div className={`dept-phones-wrap ${dept.phones.length > 3 ? 'grid-phones' : ''}`}>
                        {dept.phones.map((phone, phoneIndex) => (
                          <motion.a
                            key={phoneIndex}
                            href={`tel:${phone.replace(/\s/g, '')}`}
                            className="phone-entry"
                            whileHover={{ x: locale === 'fa' ? -8 : 8 }}
                          >
                            <span className="p-num" dir="ltr">{phone}</span>
                            <div className="p-btn">
                              <FaPhone />
                            </div>
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Sidebar: Socials & Location */}
            <div className="contact-sidebar">
              {/* Social Links */}
              <motion.div
                className="sidebar-block social-sidebar"
                initial={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h4 className="side-title">{t('socialTitle')}</h4>
                <div className="side-social-list">
                  {socialLinks.map((link, index) => {
                    const Icon = iconMap[link.icon]
                    return (
                      <motion.a
                        key={index}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`side-social-item ${link.className || ''}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="side-icon-wrap">
                          {Icon && <Icon />}
                        </div>
                        <div className="side-label">
                          <span className="side-handle">{link.handle}</span>
                        </div>
                        <FaChevronLeft className="side-arrow" />
                      </motion.a>
                    )
                  })}
                </div>
              </motion.div>

              {/* Addresses */}
              <motion.div
                className="sidebar-block address-sidebar"
                initial={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h4 className="side-title">{t('addressesTitle')}</h4>
                <div className="side-address-list">
                  {addresses.map((address, index) => (
                    <div key={index} className="side-addr-item">
                      <div className="side-addr-icon">
                        <FaMapMarkerAlt />
                      </div>
                      <div className="side-addr-info">
                        <h5>{address.title}</h5>
                        <p>{address.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Extra Info / Call to Action */}
              <motion.div
                className="sidebar-offer"
                initial={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="offer-glow"></div>
                <FaEnvelope className="offer-icon" />
                <p>{t('subtitle')}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage

