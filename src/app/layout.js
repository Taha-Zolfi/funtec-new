// مسیر: src/app/layout.js

import "./globals.css";


const siteUrl = 'https://funtec.ir';

// متادیتای اصلی سایت
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "فان تک | تولید و فروش تجهیزات شهربازی",
    template: `%s`,
  },
  description: "فان تک، برترین تولید کننده و سازنده تجهیزات و وسایل شهربازی مدرن. برای اطلاع از قیمت و خرید دستگاه های شهربازی و تجهیزات پارک با ما تماس بگیرید.",
  keywords: ["تجهیزات شهربازی", "ساخت تجهیزات شهربازی", "فروش تجهیزات شهربازی", "تولید کننده تجهیزات شهربازی", "خرید تجهیزات شهربازی", "قیمت تجهیزات شهربازی", "وسایل شهربازی", "دستگاه های شهربازی", "سازنده وسایل شهربازی"],
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

// این RootLayout دیگر نیازی به دسترسی به locale ندارد
export default function RootLayout({ children }) {
  return (
    // تگ‌های lang و dir از [locale]/page.js یا [locale]/layout.js مدیریت خواهند شد
    // اما برای سادگی می‌توان آن را اینجا نیز نگه داشت
    <html lang="fa" dir="rtl">
      <body>
        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "فان تک",
              "url": "https://funtec.ir",
              "hasPart": [
                {
                  "@type": "WebPage",
                  "name": "درباره فان تک",
                  "url": "https://funtec.ir/about"
                },
                {
                  "@type": "WebPage",
                  "name": "محصولات فان تک",
                  "url": "https://funtec.ir/products"
                },
                {
                  "@type": "WebPage",
                  "name": "اخبار فان تک",
                  "url": "https://funtec.ir/news"
                },
                {
                  "@type": "WebPage",
                  "name": "ارتباط با فان تک",
                  "url": "https://funtec.ir/fa/contact"
                }
              ]
            })
          }}
        />
        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "فان تک",
              "url": "https://funtec.ir",
              "logo": "https://funtec.ir/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+98-919-177-1727",
                "contactType": "customer service"
              },
              "description": "تولید کننده و سازنده تجهیزات و وسایل شهربازی مدرن در ایران.",
              "sameAs": [
                "https://instagram.com/Funtec.co",
                "https://t.me/funtec_co"
              ]
            })
          }}
        />
        {children}
      </body>
    </html>
  );
}
