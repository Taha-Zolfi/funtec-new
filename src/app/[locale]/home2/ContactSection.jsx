'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import {
  FaMapMarkerAlt,
  FaTelegram,
  FaInstagram,
  FaPhone,
  FaHeadset,
  FaUsers,
  FaBuilding,
  FaChevronLeft,
} from 'react-icons/fa'

const iconMap = {
  FaMapMarkerAlt,
  FaTelegram,
  FaInstagram,
  FaPhone,
  FaHeadset,
  FaUsers,
  FaBuilding,
}

const ContactSection = ({ locale = 'fa' }) => {
  const { t } = useTranslation('contact')
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  const departments = t('departments', { returnObjects: true }) || []
  const socialLinks = t('socialLinks', { returnObjects: true }) || []
  const addresses = t('addresses', { returnObjects: true }) || []

  return (
    <section className="contact-section uni-sec section-visible" ref={sectionRef} id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <div className="contact-badge">
            <span>{t('mainTitle')}</span>
          </div>
          <h2 className="contact-title">{t('mainTitle')}</h2>
          <p className="contact-subtitle">{t('subtitle')}</p>
        </div>

        <div className="contact-grid">
          {/* Right Column: Departments & Info */}
          <div className="contact-info-col">
            {/* Departments */}
            {departments.length > 0 && (
              <div className="contact-blocks-wrapper">
                {departments.map((dept, index) => {
                  const Icon = iconMap[dept.icon]
                  return (
                    <div
                      key={index}
                      className={`contact-card dept-card ${dept.phones.length > 3 ? 'wide-card' : ''}`}
                    >
                      <div className="card-glass-effect"></div>
                      <div className="dept-header">
                        <div className="dept-icon-wrapper">{Icon && <Icon className="dept-icon" />}</div>
                        <h3 className="dept-title">{dept.title}</h3>
                      </div>

                      <div className={`dept-phones-grid ${dept.phones.length > 3 ? 'many-phones' : ''}`}>
                        {dept.phones.map((phone, phoneIndex) => (
                          <a
                            key={phoneIndex}
                            href={`tel:${phone.replace(/\s/g, '')}`}
                            className="phone-item"
                          >
                            <div className="phone-icon-box">
                              <FaPhone />
                            </div>
                            <span className="phone-number">{phone}</span>
                            <FaChevronLeft className="phone-arrow" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Social & Address Combined Row */}
            <div className="contact-bottom-row">
              {/* Addresses */}
              {addresses.length > 0 && (
                <div className="info-block address-block">
                  <div className="block-header">
                    <FaMapMarkerAlt className="block-icon" />
                    <h4>{t('addressesTitle')}</h4>
                  </div>
                  <div className="address-items">
                    {addresses.map((address, index) => (
                      <div key={index} className="address-item">
                        <span className="addr-title">{address.title}:</span>
                        <p className="addr-text">{address.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Socials */}
              {socialLinks.length > 0 && (
                <div className="info-block social-block">
                  <div className="block-header">
                    <FaTelegram className="block-icon" />
                    <h4>{t('socialTitle')}</h4>
                  </div>
                  <div className="social-links-flex">
                    {socialLinks.map((link, index) => {
                      const Icon = iconMap[link.icon]
                      return (
                        <a
                          key={index}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`social-btn ${link.className || ''}`}
                          title={link.handle}
                        >
                          <div className="social-btn-glass"></div>
                          {Icon && <Icon />}
                        </a>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
