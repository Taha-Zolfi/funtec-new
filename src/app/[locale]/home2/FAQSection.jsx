"use client"

import { getUrl } from '@/lib/utils'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { HelpCircle, MessageCircle, ArrowLeftRight } from 'lucide-react'
import GridShine from './GridShine'
import './FAQSection.css'

const FAQSection = ({ locale = 'fa' }) => {
  const { t } = useTranslation('home')
  const faqs = useMemo(() => t('faqs', { returnObjects: true }) || [], [t])

  return (
    <section className="faq-modern-visible uni-sec" id="faq">
      <GridShine seed={17} count={5} />
      <div className="faq-container-visible">
        
        {/* Header Section */}
        <div className="faq-header-v2">
          <div className="faq-badge-v2">
            <HelpCircle size={16} />
            <span>{t('faqBadge') || (locale === 'fa' ? 'مرکز راهنمای فان‌تک' : 'FunTec Help Center')}</span>
          </div>
          <h2 className="faq-main-title">
            {t('faqTitlePart1')} <span className="highlight-text">{t('faqTitleHighlight')}</span>
          </h2>
          <p className="faq-lead-text">{t('faqSubtitle')}</p>
        </div>

        {/* FAQ Grid - All items open for SEO */}
        <div className="faq-content-grid">
          {faqs.map((faq, index) => (
            <article key={index} className="faq-card-static" itemScope itemType="https://schema.org/Question">
              <div className="faq-card-icon">
                <span className="faq-number-badge">{index + 1}</span>
              </div>
              <div className="faq-card-body">
                <h3 className="faq-question-static" itemProp="name">
                  {faq.question}
                </h3>
                <div className="faq-answer-static" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                  <div itemProp="text">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* SEO-Rich Footer CTA */}
        <div className="faq-footer-cta">
          <div className="cta-box">
            <MessageCircle className="cta-icon" />
            <div className="cta-content">
              <h4>{locale === 'fa' ? 'هنوز سوالی دارید؟' : 'Still have questions?'}</h4>
              <p>
                {locale === 'fa' 
                  ? 'کارشناسان فنی ما آماده مشاوره رایگان برای راه اندازی مرکز تفریحی شما هستند.' 
                  : 'Our technical experts are ready to provide free consultation for your entertainment center.'}
              </p>
            </div>
            <a href={getUrl(locale, `/contact`)} className="cta-button">
              {locale === 'fa' ? 'دریافت مشاوره رایگان' : 'Get Free Consultation'}
              <ArrowLeftRight size={18} className="btn-arrow" />
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}

export default FAQSection