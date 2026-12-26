'use client';

import { getUrl } from '@/lib/utils'
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import './NotFound.css';

// SpaceBackground Component - پیاده‌سازی مستقیم در همین فایل
function SpaceBackground() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // ایجاد ستاره‌های تصادفی
    const generateStars = () => {
      const starCount = 100;
      const newStars = [];
      for (let i = 0; i < starCount; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          duration: Math.random() * 3 + 2,
          delay: Math.random() * 2,
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className="space-background">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
      <div className="space-gradient" />
    </div>
  );
}

export default function NotFound() {
  const pathname = usePathname();
  const [locale, setLocale] = useState('fa');

  useEffect(() => {
    if (pathname) {
      const lang = pathname.split('/')[1];
      if (['fa', 'en', 'ar'].includes(lang)) {
        setLocale(lang);
      }
    }
  }, [pathname]);
  
  const texts = {
    fa: {
      title: '404',
      message: 'صفحه‌ای که به دنبال آن بودید پیدا نشد',
      backToHome: 'بازگشت به صفحه اصلی',
    },
    en: {
      title: '404',
      message: 'The page you were looking for was not found',
      backToHome: 'Back to Home',
    },
    ar: {
      title: '٤٠٤',
      message: 'لم يتم العثور على الصفحة التي كنت تبحث عنها',
      backToHome: 'العودة إلى الرئيسية',
    }
  };

  const t = texts[locale] || texts.fa;

  return (
    <div className="not-found-container" dir={locale === 'fa' || locale === 'ar' ? 'rtl' : 'ltr'}>
      <SpaceBackground />
      <div className="not-found-content">
        <Link href={getUrl(locale, '/')} className="logo-link">
          <Image src="/logo.png" alt="Logo" width={160} height={51} priority />
        </Link>
        <h1 className="title">{t.title}</h1>
        <p className="message">{t.message}</p>
        <Link href={getUrl(locale, '/')} className="action-btn">
          {t.backToHome}
        </Link>
      </div>
    </div>
  );
}
