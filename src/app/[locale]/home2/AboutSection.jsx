"use client"

import { getUrl } from '@/lib/utils'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  ShieldCheck, 
  Factory, 
  Wrench, 
  Award, 
  Layers, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight,
  PhoneCall,
  Sparkles,
  Compass
} from 'lucide-react'
import GridShine from './GridShine'
import './AboutSection.css'

const AboutSection = ({ locale = 'fa' }) => {
  const isRtl = locale === 'fa' || locale === 'ar'
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight

  const stats = [
    {
      num: '+۱۲۰',
      enNum: '+120',
      label: locale === 'fa' ? 'مرکز و شهربازی فعال' : locale === 'ar' ? 'مركز ترفيهي نشط' : 'Active Entertainment Centers',
      desc: locale === 'fa' ? 'راه‌اندازی موفق در سراسر ایران و کشورهای همسایه' : locale === 'ar' ? 'تشغيل ناجح في مدن متعدد' : 'Deployed across Iran and regional markets'
    },
    {
      num: '۲۴ ماه',
      enNum: '24 Mo',
      label: locale === 'fa' ? 'گارانتی طلایی کارخانه' : locale === 'ar' ? 'ضمان المصنع الذهبي' : 'Golden Factory Warranty',
      desc: locale === 'fa' ? 'تأمین مستقیم قطعات یدکی بدون اتلاف وقت و واسطه' : locale === 'ar' ? 'دعم مباشر دون وسطاء تجاريين' : 'Direct spare parts backup without intermediaries'
    },
    {
      num: '۳۰٪',
      enNum: '30%',
      label: locale === 'fa' ? 'بهینه‌سازی بودجه' : locale === 'ar' ? 'توفير التكاليف' : 'Budget Optimization',
      desc: locale === 'fa' ? 'خرید مستقیم از خط تولید با حذف دلالان بازار' : locale === 'ar' ? 'شراء مباشر من خط الإنتاج' : 'Factory-direct acquisition eliminating middleman fees'
    },
    {
      num: '۱۰ سال',
      enNum: '10 Yrs',
      label: locale === 'fa' ? 'پشتیبانی و تأمین قطعات' : locale === 'ar' ? 'خدمات ما بعد البيع' : 'Spare Parts Retention',
      desc: locale === 'fa' ? 'همراهی گام‌به‌گام با سرمایه‌گذار در تمام سال‌های بهره‌برداری' : locale === 'ar' ? 'دعم فني وتوفير قطع غيار دائم' : 'Long-term partnership with ongoing technical assistance'
    }
  ]

  const pillars = [
    {
      icon: Factory,
      title: locale === 'fa' ? 'تولید مستقیم؛ خرید بدون واسطه از کارخانه' : locale === 'ar' ? 'إنتاج مباشر من المصنع' : 'Factory-Direct Manufacturing',
      desc: locale === 'fa' 
        ? 'فان‌تک به عنوان تولیدکننده تجهیزات شهربازی در ایران، صفر تا صد سازه‌های بازی، قطعات مکانیکی و سامانه‌های دیجیتال را در خط تولید اختصاصی خود می‌سازد؛ این یعنی بهترین لیست قیمت، بدون سوداگری دلالان و با امکان بازدید حضوری از خط تولید.'
        : 'FunTec designs, engineers, and fabricates amusement equipment on its dedicated factory floor, guaranteeing the best commercial pricing and authentic build quality.'
    },
    {
      icon: ShieldCheck,
      title: locale === 'fa' ? 'استاندارد ملی، گواهینامه‌ها و ایمنی حداکثری' : locale === 'ar' ? 'معايير أمان دولية ومحلية' : 'Certified Structural Safety',
      desc: locale === 'fa'
        ? 'رعایت کلیه استانداردهای ملی و بین‌المللی تجهیزات تفریحی، پروفیل‌های فولادی گالوانیزه مقاوم در برابر خستگی، رنگ‌های الکترواستاتیک کوره ضدخراش و فوم‌های ضربه‌گیر استاندارد برای محافظت حداکثری از کودکان و بازیکنان.'
        : 'Strict adherence to national and international amusement safety codes, using heavy-duty galvanized structural frames, lead-free oven-cured finishes, and calibrated deceleration foam pads.'
    },
    {
      icon: Compass,
      title: locale === 'fa' ? 'طراحی سه‌بعدی و جانمایی رایگان پلان سالن' : locale === 'ar' ? 'تصميم ثلاثي الأبعاد مجاني' : 'Complimentary 3D Space Zoning',
      desc: locale === 'fa'
        ? 'پیش از هرگونه سفارش، مهندسان معماری فان‌تک پلان و ابعاد سالن شما را به صورت سه‌بعدی (3D/CAD) مدل‌سازی می‌کنند تا با بهترین ترکیب دستگاه‌ها، حداکثر ظرفیت پذیرش و بالاترین بازگشت سرمایه (ROI) حاصل شود.'
        : 'Our engineering team drafts bespoke 3D layouts adapted to your facility floorplan, maximizing patron flow and revenue density before any fabrication begins.'
    },
    {
      icon: Wrench,
      title: locale === 'fa' ? 'نصب تخصصی در محل و آموزش پرسنل' : locale === 'ar' ? 'تركيب ميداني وتدريب الطاقم' : 'Turnkey Installation & Training',
      desc: locale === 'fa'
        ? 'تیم مجرب نصب فان‌تک در محل پروژه شما حاضر شده، کلیه تجهیزات را با استانداردهای نهایی مونتاژ و تست کرده و پرسنل و اپراتورهای شما را برای بهره‌برداری اصولی، ایمن و پربازده آموزش می‌دهد.'
        : 'Our certified field engineers handle complete on-site assembly, load verification, electrical calibration, and full operational training for your management team.'
    }
  ]

  return (
    <section 
      className="about-section uni-sec" 
      id="about" 
      aria-labelledby="about-heading"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <GridShine seed={7} count={5} />
      
      <div className="about-container">
        
        {/* ===================================================================
            1. EDITORIAL HEADER & BRAND STATURE
            =================================================================== */}
        <header className="about-header">
          <div className="about-badge-wrap">
            <span className="about-badge">
              <Sparkles size={14} className="badge-icon" />
              <span>{locale === 'fa' ? 'کارخانه تولید تجهیزات شهربازی فان‌تک' : locale === 'ar' ? 'مصنع فان تك لمعدات الملاهي' : 'FunTec Amusement Engineering'}</span>
            </span>
          </div>

          <h2 id="about-heading" className="about-title">
            {locale === 'fa' ? (
              <>
                پیشرو در طراحی، ساخت و راه‌اندازی{' '}
                <span className="about-highlight">مدرن‌ترین تجهیزات شهربازی</span> در ایران
              </>
            ) : locale === 'ar' ? (
              <>
                الشركة الرائدة في تصميم وتصنيع{' '}
                <span className="about-highlight">معدات الملاهي والمراكز الترفيهية</span>
              </>
            ) : (
              <>
                Leading Manufacturer of{' '}
                <span className="about-highlight">Modern Amusement Equipment</span>
              </>
            )}
          </h2>

          <p className="about-lead">
            {locale === 'fa' ? (
              <>
                <strong>فان‌تک (FunTec)</strong> بزرگترین مرکز تخصصی <strong>خرید تجهیزات شهربازی سرپوشیده و روباز</strong>، 
                سیستم‌های لیزرتگ، اتاق فرار، حریم وحشت و مجموعه‌های مدرن تفریحی در ایران است. 
                ما با بیش از یک دهه تجربه در مهندسی سازه، الکترونیک تعاملی و اجرای ده‌ها پروژه موفق کشوری، 
                بهترین کیفیت صنعتی را با مناسب‌ترین <strong>لیست قیمت وسایل شهربازی</strong> و گارانتی طلایی بدون واسطه به سرمایه‌گذاران ارائه می‌دهیم.
              </>
            ) : locale === 'ar' ? (
              <>
                فان تك هي الشركة الرائدة في إنتاج وتجهيز أحدث ألعاب الملاهي، الليزر تگ، غرف الهروب ومراكز الترفيه العائلية. نقدم استشارات هندسية مجانية وضماناً ذهبياً مباشراً من المصنع.
              </>
            ) : (
              <>
                FunTec is Iran&apos;s premier manufacturer of indoor and outdoor amusement park equipment, professional laser tag systems, escape rooms, and interactive attractions, delivering turnkey engineering and factory-direct pricing.
              </>
            )}
          </p>
        </header>

        {/* ===================================================================
            2. SOLID PILLARS (NO GLASSMORPHISM, ROCKSTAR-GRADE INDUSTRIAL)
            =================================================================== */}
        <div className="about-pillars-grid">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <div key={index} className="about-pillar-card">
                <div className="pillar-top-row">
                  <div className="pillar-icon-box">
                    <Icon size={24} />
                  </div>
                  <span className="pillar-index">0{index + 1}</span>
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            )
          })}
        </div>

        {/* ===================================================================
            3. FACTORY STATS / PROOF OF SCALE
            =================================================================== */}
        <div className="about-stats-strip">
          {stats.map((item, index) => (
            <div key={index} className="about-stat-item">
              <div className="stat-value">{locale === 'fa' ? item.num : item.enNum}</div>
              <div className="stat-label">{item.label}</div>
              <div className="stat-desc">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* ===================================================================
            4. SEO TECHNICAL & COMMERCIAL GUIDE (HIGH VISIBILITY & AUTHORITY)
            =================================================================== */}
        <div className="about-seo-guide">
          <div className="guide-header">
            <h3 className="guide-title">
              {locale === 'fa' ? 'راهنمای تخصصی خرید تجهیزات و راه‌اندازی شهربازی ۱۴۰۵' : 'Commercial Investment & Equipment Selection Guide'}
            </h3>
            <p className="guide-sub">
              {locale === 'fa' ? 'نکات کلیدی که هر سرمایه‌گذار پیش از راه‌اندازی مرکز تفریحی باید بداند:' : 'Key insights every investor should know before launching an entertainment venue:'}
            </p>
          </div>

          <div className="guide-columns">
            <article className="guide-article">
              <h4 className="article-title">
                {locale === 'fa' ? '۱. تجهیزات شهربازی سرپوشیده؛ سودآوری بالا در تمام فصول' : '1. Indoor Equipment & Year-Round High Returns'}
              </h4>
              <p>
                {locale === 'fa' ? (
                  <>
                    <strong>خرید تجهیزات شهربازی سرپوشیده</strong> به دلیل امکان فعالیت در ۳۶۵ روز سال و بی‌نیازی به شرایط جوی، یکی از سودآورترین سرمایه‌گذاری‌هاست. 
                    ترکیب هوشمند سافت‌پلی (Soft Play)، ترامپولین‌های استاندارد، دیوارهای صخره‌نوردی و بخش‌های تعاملی دیجیتال برای رده سنی خردسال و نوجوان، 
                    جریان پایدار درآمدزایی هفتگی و ماهانه را برای مجتمع‌های تجاری و مراکز تفریحی تضمین می‌کند.
                  </>
                ) : (
                  <>
                    Indoor amusement equipment delivers continuous 365-day cash flow unhindered by seasonal weather, combining soft play and interactive systems for high family footfall.
                  </>
                )}
              </p>
            </article>

            <article className="guide-article">
              <h4 className="article-title">
                {locale === 'fa' ? '۲. سیستم‌های های‌تک و پرهیجان؛ لیزرتگ و اتاق وحشت' : '2. High-Yield Tech Anchors: Laser Tag & Escape Rooms'}
              </h4>
              <p>
                {locale === 'fa' ? (
                  <>
                    علاوه بر وسایل کلاسیک، اضافه کردن دستگاه‌های پرمخاطب مانند <strong>لیزرتگ (Laser Tag)</strong>، لیزرماز و سینما وحشت باعث جذب نسل جوان و افزایش چشمگیر تکرار مراجعه (Repeat Visits) می‌شود. سیستم‌های لیزرتگ اختصاصی فان‌تک بدون قطعی و با سناریوهای متنوع نرم‌افزاری بالاترین رضایت مشتری را ثبت کرده‌اند.
                  </>
                ) : (
                  <>
                    Incorporating digital anchors such as wireless Laser Tag, escape chambers, and 3D horror attractions significantly broadens demographic appeal and repeat visitation.
                  </>
                )}
              </p>
            </article>

            <article className="guide-article">
              <h4 className="article-title">
                {locale === 'fa' ? '۳. گارانتی طلایی، تأمین قطعات و خدمات پس از فروش' : '3. Direct Factory Warranty & Rapid Field Support'}
              </h4>
              <p>
                {locale === 'fa' ? (
                  <>
                    بزرگترین ریسک در راه‌اندازی شهربازی، توقف دستگاه‌ها به دلیل نبود قطعات یدکی است. 
                    <strong>کارخانه فان‌تک</strong> با ارائه <strong>۲۴ ماه گارانتی طلایی</strong> و تأمین مستقیم ۱۰ ساله کلیه قطعات از انبار مرکزی، تضمین می‌کند که مرکز تفریحی شما در روزهای شلوغ و تعطیلات هرگز دچار توقف کاری نخواهد شد.
                  </>
                ) : (
                  <>
                    Our 24-month unconditional parts warranty backed by comprehensive domestic warehouse inventories guarantees zero operational downtime during peak holiday rushes.
                  </>
                )}
              </p>
            </article>
          </div>

          {/* Consultation CTA Strip */}
          <div className="about-cta-strip">
            <div className="cta-copy">
              <span className="cta-tag">{locale === 'fa' ? 'مشاوره رایگان تخصصی' : 'Free Expert Consultation'}</span>
              <h4 className="cta-headline">
                {locale === 'fa' ? 'قصد راه‌اندازی مرکز تفریحی یا خرید تجهیزات شهربازی دارید؟' : 'Planning to launch an entertainment center or purchase amusement equipment?'}
              </h4>
              <p className="cta-sub">
                {locale === 'fa' ? 'کارشناسان فنی فان‌تک آماده ارائه مشاوره رایگان در انتخاب دستگاه‌ها، برآورد هزینه‌ها و طراحی پلان سالن شما هستند.' : 'Speak directly with our engineering and commercial specialists for tailored space zoning and price quotes.'}
              </p>
            </div>
            <div className="cta-actions">
              <Link href={getUrl(locale, `/contact`)} className="about-primary-btn">
                <span>{locale === 'fa' ? 'درخواست استعلام قیمت و مشاوره' : 'Request Pricing & Consultation'}</span>
                <ArrowIcon size={18} />
              </Link>
              <Link href={getUrl(locale, `/products`)} className="about-secondary-btn">
                <span>{locale === 'fa' ? 'کاتالوگ محصولات' : 'View Products'}</span>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default AboutSection