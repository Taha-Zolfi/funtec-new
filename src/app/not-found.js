'use client';

import Link from 'next/link';
import Image from 'next/image';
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

export default function RootNotFound() {
  return (
    <div className="not-found-container" dir="rtl">
      <SpaceBackground />
      <div className="not-found-content">
        <Link href="/fa" className="logo-link">
          <Image src="/logo.png" alt="لوگو فان تک" width={160} height={51} priority />
        </Link>
        <h1 className="title">404</h1>
        <p className="message">صفحه‌ای که به دنبال آن بودید پیدا نشد</p>
        <Link href="/fa" className="action-btn">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  );
}
