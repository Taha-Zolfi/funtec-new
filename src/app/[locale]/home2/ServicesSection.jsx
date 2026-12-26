"use client"

import { getUrl } from '@/lib/utils'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import './ServicesSection.css'

const ServicesSection = ({ locale = 'fa' }) => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const sectionRef = useRef(null)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`/api/services?locale=${locale}`)
        if (!response.ok) throw new Error('Failed to fetch services')
        const data = await response.json()
        const servicesArray = Array.isArray(data) ? data : (data.data || [])
        setServices(servicesArray)
      } catch (error) {
        console.error('Error fetching services:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [locale])

  useEffect(() => {
    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.fade-in')
      elements.forEach((el) => {
        if (el && typeof el.classList?.add === 'function') {
          el.classList.add('visible')
        }
      })
    }
  }, [services, loading])

  return (
    <section className="services-section" ref={sectionRef} id="services">
      <div className="services-container">
        {loading ? (
          <div className="loading-services">
            <div className="loading-spinner"></div>
            <p>در حال بارگذاری خدمات...</p>
          </div>
        ) : (
          <>
            <h1 className="services-title fade-in">خدمات ما</h1>
            <p className="services-subtitle fade-in">
              خدمات جامع طراحی، ساخت، نصب و مشاوره برای شهربازی‌ها
            </p>

            <div className="services-grid">
              <div className="service-card fade-in">
                <div className="service-icon">🎨</div>
                <h2>طراحی</h2>
                <p>
                  طراحی حرفه‌ای و مدرن تجهیزات شهربازی با استفاده از آخرین استانداردهای جهانی و توجه به جزئیات.
                </p>
              </div>

              <div className="service-card fade-in">
                <div className="service-icon">🔧</div>
                <h2>ساخت</h2>
                <p>
                  ساخت و تولید تجهیزات شهربازی با کیفیت بالا و استفاده از بهترین مواد اولیه و تکنولوژی‌های روز.
                </p>
              </div>

              <div className="service-card fade-in">
                <div className="service-icon">⚙️</div>
                <h2>نصب</h2>
                <p>
                  نصب و راه‌اندازی تجهیزات شهربازی توسط تیم متخصص و با تجربه با گارانتی کامل خدمات.
                </p>
              </div>

              <div className="service-card fade-in">
                <div className="service-icon">💡</div>
                <h2>مشاوره</h2>
                <p>
                  مشاوره تخصصی و رایگان برای انتخاب بهترین تجهیزات و راه‌اندازی شهربازی موفق.
                </p>
              </div>
            </div>

            <div className="automation-section fade-in">
              <div className="automation-content">
                <div className="automation-icon">💳</div>
                <div className="automation-text">
                  <h2>اتوماسیون کارتخوان شهربازی</h2>
                  <p>
                    سیستم مدیریت و کارتخوان هوشمند برای شهربازی‌ها که امکان مدیریت کامل بازی‌ها، کارت‌های اعتباری، گزارش‌گیری و کنترل را فراهم می‌کند. این سیستم با رابط کاربری ساده و کارآمد، مدیریت شهربازی را به صورت کامل خودکار می‌کند.
                  </p>
                </div>
              </div>
            </div>

            {services.length > 0 && (
              <div className="services-list fade-in">
                <h2 className="services-list-title">سرویس‌های تخصصی</h2>
                <div className="services-list-grid">
                  {services.slice(0, 6).map((service) => (
                    <Link 
                      key={service.id} 
                      href={getUrl(locale, `/services/${service.id}`)}
                      className="service-item"
                    >
                      {service.images && (
                        <div className="service-item-image">
                          <Image
                            src={service.images}
                            alt={service.name || 'سرویس'}
                            width={80}
                            height={80}
                            className="service-image"
                          />
                        </div>
                      )}
                      <h3>{service.name || 'سرویس بدون نام'}</h3>
                    </Link>
                  ))}
                </div>
                {services.length > 6 && (
                  <div className="services-actions">
                    <Link href={getUrl(locale, `/services`)} className="view-all-services-button">
                      مشاهده همه خدمات
                    </Link>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default ServicesSection
