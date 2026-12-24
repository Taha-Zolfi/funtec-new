'use client';

import { getUrl } from '@/lib/utils'
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import html2canvas from 'html2canvas';

// --- HELPER FUNCS ---
const pl = (obj, loc) => obj?.[loc] ?? obj?.fa ?? obj?.en ?? "—";
const fmtNum = (n, loc) => Number(n || 0).toLocaleString(loc === 'fa' ? 'fa-IR' : loc === 'ar' ? 'ar' : 'en-US');
const fmtDate = (d, loc) => {
    if (!d) return "—";
    const date = new Date(d);
    if (isNaN(date.getTime())) return "—";
    return date.toLocaleDateString(loc === 'fa' ? 'fa-IR' : loc === 'ar' ? 'ar' : 'en-US');
};

// --- ICON COMPONENT (Exact SVGs from test.html) ---
const Icon = ({ kind, size = 18 }) => {
    const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
    switch (kind) {
        case 'spark': return <svg {...props}><path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" /></svg>;
        case 'zap': return <svg {...props}><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" /></svg>;
        case 'shield': return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="M9 12l2 2 4-5" /></svg>;
        case 'star': return <svg {...props}><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7Z" /></svg>;
        case 'park': return <svg {...props}><path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" /></svg>;
        case 'loc': return <svg {...props}><path d="M12 21s7-4.4 7-11a7 7 0 0 0-14 0c0 6.6 7 11 7 11Z" /><path d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></svg>;
        case 'clock': return <svg {...props}><path d="M8 7V3m8 4V3M4 11h16M6 5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" /></svg>;
        case 'user': return <svg {...props}><path d="M4 4h16v12H5.17L4 17.17V4Z" /><path d="M8 9h8M8 12h6" /></svg>;
        case 'check': return <svg {...props}><path d="M20 6 9 17l-5-5" /></svg>;
        case 'info': return <svg {...props}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>;
        case 'chevron': return <svg {...props}><path d="m9 18 6-6-6-6" /></svg>;
        case 'download': return <svg {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
        case 'copy': return <svg {...props}><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;
        case 'search': return <svg {...props}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>;
        case 'x': return <svg {...props}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;
        case 'external': return <svg {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>;
        case 'cap': return <svg {...props}><path d="M2 10L12 5L22 10L12 15L2 10Z" /><path d="M6 12V17C6 18.1 6.9 19 8 19H16C17.1 19 18 18.1 18 17V12" /><path d="M22 10V16" /></svg>;
        case 'chart': return <svg {...props}><path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20V14" /></svg>;
        case 'target': return <svg {...props}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;
        case 'doc': return <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>;
        case 'box': return <svg {...props}><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>;
        default: return null;
    }
};

const I18N_FULL = {
    fa: {
        headerSubtitle: "باشگاه اختصاصی", demoHint: "نمایش دمو: مشتری را انتخاب کنید", lblCustomer: "مشتری",
        btnGoHome: "صفحه اصلی",
        heroTagline: "خوشحالیم که بخشی از دنیای هیجان‌انگیز فان‌تک هستید. این صفحه اختصاصی شما برای مرور خاطرات و کشف فرصت‌های جدید است.",
        lblMemberSince: "عضویت از", lblStatus: "وضعیت", lblPark: "مجموعه", lblLocation: "مکان پروژه",
        trust1Title: "پیشنهادها دقیق و کاربردی", trust1Desc: "بر اساس پروژه و سلیقه شما، نه فقط پرفروش‌ها.",
        trust2Title: "پشتیبانی VIP", trust2Desc: "پاسخ‌گویی سریع، راهنمایی فنی، و پیگیری تا نتیجه.",
        trust3Title: "گارانتی اصالت", trust3Desc: "قطعات مطمئن + داکیومنت فنی + آپدیت‌های نرم‌افزاری.",
        tabOverview: "نمای کلی", tabPerks: "امتیازات VIP", tabProducts: "محصولات ما", tabMemories: "خاطرات", tabOffers: "منتخب‌ها", tabSupport: "پشتیبانی",
        picksSearchPh: "جستجو در محصولات...", allCats: "همه دسته‌ها",
        journeyTitle: "مسیر شما در FUNTEC", journeyDesc: "خلاصه‌ای از نقاط عطف، سفارش‌ها و تجربه‌ها—به‌روزرسانی شده برای شما.",
        nextStepTitle: "گام بعدی پیشنهادی", nextStepDesc: "اگر دنبال یک ارتقای چشم‌گیر هستید، روی بسته «سینمای تعاملی + افکت‌های نوری» تمرکز کنید.",
        btnFocusPicks: "دیدن محصولات", cardTitle: "کارت عضویت دیجیتال", cardDesc: "برای اشتراک‌گذاری سریع یا ذخیره روی موبایل.",
        btnCopyId: "کپی شناسه", perksTitle: "امتیازات سطح VIP", perksDesc: "این‌ها مزیت‌هایی هستند که برای اعضای VIP فعال می‌کنیم.",
        perksNote: "* بسته به شهر و موجودی قابل تغییر است",
        picksTitle: "محصولات اختصاصی", picksDesc: "محصولات منتخب برای پروژه شما.",
        lblResults: "نتیجه", btnAddBundle: "افزودن به لیست", bundleTitle: "پکیج پیشنهادی برای اثر WOW", bundleDesc: "یک ترکیب آماده برای تجربه‌ای درخشان‌تر: کنترل مرکزی + افکت‌های نور + سنسورها.",
        memTitle: "خاطرات شما", memDesc: "تصاویر ویژه از پروژه/بازدید شما—برای یادگاری و اشتراک‌گذاری.", memThumbsLbl: "گالری", memPrev: "قبلی", memNext: "بعدی", memFullscreen: "نمایش تمام‌صفحه", memDownload: "دانلود این تصویر",
        offersTitle: "محصولات برتر", offersDesc: "تکنولوژی‌های پیشرفته برای ارتقای پروژه شما.",
        lblTimer: "زمان باقی‌مانده", btnRedeem: "مشاهده محصولات", btnScrollPicks: "دیدن محصولات",
        offerHeadline: "محصولات", offerBadge: "VIP", lblOfferCode: "کد", lblOfferValue: "ارزش", btnCopyOffer: "کپی کد", btnRedeemNow: "درخواست اعمال روی پیش‌فاکتور",
        offerFootnote: "* برای اطلاعات بیشتر درخواست پشتیبانی ثبت کنید.", offerExtrasTitle: "ویژگی‌های اختصاصی", recommendTimeTitle: "زمان مناسب اقدام", recommendTimeDesc: "برای برنامه‌ریزی اجرا، بهتر است تا پایان این هفته اعلام کنید.",
        btnGoSupportOffer: "ثبت درخواست", btnAddToCalendar: "افزودن به تقویم",
        supportTitle: "پشتیبانی VIP", supportDesc: "سریع‌ترین راه برای گرفتن راهنمایی فنی، قیمت‌گذاری یا پیگیری سفارش.",
        faqTitle: "پاسخ سریع", faqDesc: "چند سوال رایج اعضای VIP.",
        formTitle: "ثبت درخواست", formDesc: "جزئیات را بفرستید تا کارشناس مناسب به شما وصل شود.",
        formName: "نام", formPhone: "موبایل", formTopic: "موضوع", formUrgency: "اولویت", formMsg: "پیام", btnSend: "ارسال درخواست",
        lblViewDetails: "جزئیات محصول",
        privacyNote: "ارسال این فرم به‌صورت دمو ذخیره می‌شود (بدون ارسال به سرور).",
        ctaBadge: "NEXT LEVEL", ctaTitle: "آماده ماجراجویی بعدی هستید؟", ctaDesc: "با جدیدترین تکنولوژی‌های شهربازی و اتاق فرار فان‌تک، تجربه‌های خیره‌کننده بسازید.",
        footerCatalog: "مشاهده کاتالوگ کامل", footerShare: "اشتراک‌گذاری صفحه",
        statusLoyal: "وفادار / سطح ", toastCopied: "کپی شد", toastSaved: "ذخیره شد", toastLinkCopied: "لینک صفحه کپی شد.", toastOfferCopied: "کد پیشنهاد کپی شد.",
        btnOpenSupport: "ارسال درخواست پشتیبانی", noMilestones: "هنوز رویدادی ثبت نشده است.", cardScanInfo: "این کد را در مجموعه‌های فان‌تک اسکن کنید.",
        toastIdCopied: "شناسه عضویت کپی شد.", toastCardSavedDesc: "کارت عضویت با موفقیت ذخیره شد.",
        offersCreateRequest: "ثبت درخواست استفاده", offersAddCalendar: "افزودن به تقویم", toastPhotoSaved: "تصویر ذخیره شد.",
        toastSuccessSupport: "درخواست شما با موفقیت ثبت شد و در پنل مدیریت قابل مشاهده است."
    },
    en: {
        headerSubtitle: "Exclusive FUNTEC Customer Club", demoHint: "Demo View", lblCustomer: "Customer",
        btnGoHome: "Home",
        heroTagline: "We're thrilled to have you in the exciting world of Funtec. This is your personal hub to relive memories and discover new thrills.",
        lblMemberSince: "Member Since", lblStatus: "Status", lblPark: "Park", lblLocation: "Project Location",
        trust1Title: "Precise Picks", trust1Desc: "Based on project.", trust2Title: "VIP Support", trust2Desc: "Fast response.", trust3Title: "Authenticity", trust3Desc: "Trusted parts.",
        tabOverview: "Overview", tabPerks: "VIP Perks", tabProducts: "Products", tabMemories: "Memories", tabOffers: "Selected", tabSupport: "Support",
        picksSearchPh: "Search products...", allCats: "All Categories",
        journeyTitle: "Your Growth Journey", journeyDesc: "A snapshot of our strategic progress together.",
        nextStepTitle: "Recommended Next Step for Your Park", nextStepDesc: "Based on our latest analysis, we recommend this upgrade.",
        btnFocusPicks: "View Special Offer", cardTitle: "Gold Membership Pass", cardDesc: "Your unique ID for accessing VIP services.",
        btnCopyId: "Copy ID", perksTitle: "Your Exclusive Perks", perksDesc: "As a VIP member, these dedicated services are always active for you.",
        parksNote: "* Subject to availability",
        picksTitle: "Personal Picks", picksDesc: "Curated for you.",
        lblResults: "Results", btnAddBundle: "Add to list", bundleTitle: "Suggested Bundle", bundleDesc: "A ready mix for brilliance.",
        memTitle: "Memories", memDesc: "Your project visuals.", memThumbsLbl: "Gallery", memPrev: "Prev", memNext: "Next", memFullscreen: "Fullscreen View", memDownload: "Save Image",
        offersTitle: "Featured Products", offersDesc: "High-end tech for your project.",
        lblTimer: "Time Left", btnRedeem: "See Products", btnScrollPicks: "Our Products",
        offerHeadline: "Products", offerBadge: "VIP", lblOfferCode: "Code", lblOfferValue: "Value", btnCopyOffer: "Copy", btnRedeemNow: "Apply to quote",
        offerFootnote: "* Contact support for details.", offerExtrasTitle: "Featured Specs", recommendTimeTitle: "Action Time", recommendTimeDesc: "Best to notify by end of week.",
        btnGoSupportOffer: "Request", btnAddToCalendar: "Calendar",
        supportTitle: "VIP Support", supportDesc: "Fastest way to get help.",
        faqTitle: "FAQ", faqDesc: "Common questions.",
        formTitle: "VIP Strategic Support", formDesc: "Communicate directly with our executive team for technical or sales needs.",
        formName: "Full Name", formPhone: "Phone Number", formTopic: "Topic", formUrgency: "Urgency", formMsg: "How can we assist?", btnSend: "Submit System Request",
        lblViewDetails: "Technical Details",
        privacyNote: "Your requests are prioritized in our VIP queue.",
        ctaBadge: "NEXT LEVEL", ctaTitle: "Ready for Next?", ctaDesc: "Build thrills.",
        footerCatalog: "Catalog", footerShare: "Share Page",
        statusLoyal: "Loyal / Tier ", toastCopied: "Copied", toastSaved: "Saved", toastLinkCopied: "Link copied.", toastOfferCopied: "Code copied.",
        btnOpenSupport: "Open Support", noMilestones: "No milestones recorded yet.", cardScanInfo: "Present this digital pass during on-site visits.",
        toastIdCopied: "Member ID copied.", toastCardSavedDesc: "Card saved to your device.",
        offersCreateRequest: "Create Request", offersAddCalendar: "Add to Calendar", toastPhotoSaved: "Photo saved.",
        toastSuccessSupport: "Request submitted successfully to our central system."
    },
    ar: {
        headerSubtitle: "نادي عملاء فان‌تك الحصري", demoHint: "عرض تجريبي", lblCustomer: "العميل",
        btnGoHome: "الرئيسية",
        heroTagline: "سعداء بانضمامك لعالم فنتك المثير.",
        lblMemberSince: "عضو منذ", lblStatus: "الحالة", lblPark: "المتنزه", lblLocation: "الموقع",
        trust1Title: "ترشيحات دقيقة", trust1Desc: "حسب المشروع.", trust2Title: "دعم VIP", trust2Desc: "رد سريع.", trust3Title: "أصالة", trust3Desc: "قطع موثوقة.",
        tabOverview: "نظرة عامة", tabPerks: "مزايا VIP", tabProducts: "منتجاتنا", tabMemories: "الذكريات", tabOffers: "مختارات", tabSupport: "الدعم",
        picksSearchPh: "بحث...", allCats: "كل الفئات",
        journeyTitle: "رحلة نموك", journeyDesc: "لمحة عن تقدمنا الاستراتيجي معاً.",
        nextStepTitle: "الخطوة التالية الموصى بها لمتنزهك", nextStepDesc: "بناءً على أحدث تحليلاتنا، نوصي بهذا الترقية.",
        btnFocusPicks: "عرض العرض الخاص", cardTitle: "بطاقة العضوية الذهبية", cardDesc: "معرفك الفريد للوصول إلى خدمات VIP.",
        btnCopyId: "نسخ المعرف", perksTitle: "مزاياك الحصرية", perksDesc: "بصفتك عضواً في VIP، هذه الخدمات المخصصة نشطة دائماً لك.",
        perksNote: "* حسب التوفر",
        picksTitle: "ترشيحات خاصة", picksDesc: "منتجات مختارة.",
        lblResults: "النتائج", btnAddBundle: "إضافة", bundleTitle: "حزمة مقترحة", bundleDesc: "مزيج جاهز.",
        memTitle: "ذكريات", memDesc: "صور المشروع.", memThumbsLbl: "المعرض", memPrev: "السابق", memNext: "التالي", memFullscreen: "عرض ملء الشاشة", memDownload: "حفظ الصورة",
        offersTitle: "منتجات مختارة", offersDesc: "تقنيات متقدمة لمشروعك.",
        lblTimer: "الوقت المتبقي", btnRedeem: "عرض المنتجات", btnScrollPicks: "منتجاتنا",
        offerHeadline: "منتجات", offerBadge: "VIP", lblOfferCode: "کود", lblOfferValue: "ارزش", btnCopyOffer: "نسخ", btnRedeemNow: "تطبيق",
        offerFootnote: "* تواصل مع الدعم للمزيد.", offerExtrasTitle: "المواصفات", recommendTimeTitle: "وقت العمل", recommendTimeDesc: "يفضل قبل نهاية الأسبوع.",
        btnGoSupportOffer: "طلب", btnAddToCalendar: "التقويم",
        supportTitle: "دعم VIP", supportDesc: "أسرع طريقة.",
        faqTitle: "أسئلة", faqDesc: "إجابات.",
        formTitle: "دعم VIP الاستراتيجي", formDesc: "تواصل مباشرة مع فريقنا التنفيذي لاحتياجاتك الفنية أو المبيعات.",
        formName: "الاسم الكامل", formPhone: "رقم الهاتف", formTopic: "الموضوع", formUrgency: "الأولوية", formMsg: "كيف يمكننا مساعدتك؟", btnSend: "إرسال طلب النظام",
        lblViewDetails: "تفاصيل فنية",
        privacyNote: "يتم إعطاء الأولوية لطلباتك في طابور VIP الخاص بنا.",
        ctaBadge: "NEXT LEVEL", ctaTitle: "جاهز؟", ctaDesc: "اصنع الإثارة.",
        footerCatalog: "الكتالوج", footerShare: "مشاركة الصفحة",
        statusLoyal: "وفيّ / مستوى ", toastCopied: "تم النسخ", toastSaved: "تم الحفظ", toastLinkCopied: "تم نسخ الرابط.", toastOfferCopied: "تم نسخ الكود.",
        btnOpenSupport: "فتح الدعم", noMilestones: "لم يتم تسجيل أي معالم بعد.", cardScanInfo: "قدم هذه البطاقة الرقمية أثناء الزيارات الميدانية.",
        toastIdCopied: "تم نسخ المعرف.", toastCardSavedDesc: "تم حفظ البطاقة.",
        offersCreateRequest: "طلب العرض", offersAddCalendar: "إضافة للتقويم", toastPhotoSaved: "تم حفظ الصورة.",
        toastSuccessSupport: "تم تقديم الطلب بنجاح إلى نظامنا المركزي."
    }
};

const PERKS_DATA = [
    { icon: 'zap', title: { fa: "اولویت پاسخ‌گویی", en: "Priority response", ar: "أولوية الاستجابة" }, desc: { fa: "پاسخ سریع با مسیر اختصاصی VIP.", en: "Fast response with VIP routing.", ar: "استجابة أسرع عبر مسار VIP." } },
    { icon: 'star', title: { fa: "کالیبراسیون دوره‌ای", en: "Periodic calibration", ar: "معايرة دورية" }, desc: { fa: "بهینه‌سازی سنسورها و افکت‌ها برای بهترین تجربه.", en: "Tune sensors and effects for top performance.", ar: "ضبط الحساسات والمؤثرات لأفضل أداء." } },
    { icon: 'shield', title: { fa: "داکیومنت فنی اختصاصی", en: "Custom tech docs", ar: "توثيق تقني مخصص" }, desc: { fa: "راهنمای نصب/نگهداری، نقشه اتصال و چک‌لیست.", en: "Maintenance guides, wiring maps, checklists.", ar: "أدلة صيانة وخرائط توصيل وقوائم فحص." } },
    { icon: 'park', title: { fa: "قطعات رزرو", en: "Spare parts", ar: "قطع احتياطية" }, desc: { fa: "قطعات کلیدی با موجودی پیشنهادی و زمان تامین کوتاه‌تر.", en: "Key spares with quicker procurement.", ar: "قطع أساسية مع توفر أسرع." } },
    { icon: 'cap', title: { fa: "آموزش تیم اپراتور", en: "Operator training", ar: "تدريب فريق التشغيل" }, desc: { fa: "سناریوی اجرا، حل خطاهای رایج، و نگهداری روزانه.", en: "Runbooks, common fixes, daily care.", ar: "إجراءات تشغيل، حلول شائعة، وصيانة يومية." } },
    { icon: 'chart', title: { fa: "گزارش و آنالیتیکس", en: "Reports & analytics", ar: "تقارير وتحليلات" }, desc: { fa: "گزارش عملکرد، نرخ خطا و پیشنهادهای بهبود.", en: "Health metrics, error rates, improvements.", ar: "مؤشرات الأداء، معدلات الأخطاء، وتحسينات." } }
];

const FAQ_DATA = [
    { q: { fa: "چطور پیشنهادها را دقیق‌تر کنم؟", en: "How do I get more accurate picks?", ar: "كيف أحصل على ترشيحات أدق؟" }, a: { fa: "از بخش «مینی‌نظرسنجی» هدف پروژه را انتخاب کنید یا درخواست پشتیبانی ثبت کنید.", en: "Use the quick survey to state your goals, or create a VIP support request.", ar: "استخدم الاستبيان السريع لتحديد الهدف، أو أنشئ طلب دعم VIP." } },
    { q: { fa: "اگر محصول موجود نبود چه می‌شود؟؟", en: "What if a product is out of stock?", ar: "ماذا لو كان المنتج غير متوفر؟" }, a: { fa: "معادل‌های فنی پیشنهاد می‌دهیم و زمان تامین را شفاف اعلام می‌کنیم.", en: "We recommend technical alternatives and share clear lead times.", ar: "نقترح بدائل تقنية ونوضح زمن التوريد." } },
    { q: { fa: "آیا نصب و راه‌اندازی هم انجام می‌دهید؟", en: "Do you handle installation?", ar: "هل تتولون التركيب؟" }, a: { fa: "بله—از بازدید فنی تا نصب و کالیبراسیون، با SLA ویژه VIP.", en: "Yes—from site visit to install and calibration with VIP SLA.", ar: "نعم—من الزيارة الفنية إلى التركيب والمعايرة مع SLA خاص لـ VIP." } }
];

// --- PREMIUM CUSTOM SELECT ---
const CustomSelect = ({ value, onChange, options, label, icon: IconKind = 'zap', t }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find(o => o.value === value) || options[0];

    return (
        <div className="space-y-3 relative group" ref={containerRef}>
            <label className="text-[10px] text-muted2 font-black uppercase tracking-[0.3em] ml-2 opacity-60 group-hover:opacity-100 group-hover:text-gold transition-all duration-500">{label}</label>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full glass-2 border border-white/10 rounded-2xl px-6 py-6 text-sm outline-none text-white cursor-pointer flex items-center justify-between transition-all duration-500 hover:border-gold/40 hover:shadow-[0_0_30px_rgba(255,184,0,0.1)] ${isOpen ? 'border-gold shadow-[0_0_40px_rgba(255,184,0,0.2)] scale-[1.02]' : ''}`}
            >
                <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-gold text-black shadow-lg shadow-gold/30' : 'bg-white/5 text-gold/60'}`}>
                        <Icon kind={IconKind} size={18} />
                    </div>
                    <span className="font-black tracking-tight text-base">{selectedOption?.label}</span>
                </div>
                <div className={`transition-all duration-500 transform ${isOpen ? 'rotate-[-180deg] text-gold' : 'rotate-0 text-muted2'}`}>
                    <Icon kind="chevron" size={16} className="rotate-90" />
                </div>
            </button>
            {isOpen && (
                <div className="absolute top-[calc(100%+12px)] left-0 right-0 z-[100] glass-2 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl anim-rise py-3 backdrop-blur-3xl bg-[#0a0a0b]/90 ring-1 ring-white/5">
                    <div className="px-4 pb-2 mb-2 border-b border-white/5">
                        <span className="text-[9px] font-black text-muted2 bg-white/5 px-2 py-1 rounded-md uppercase tracking-widest">{t('lblResults')}</span>
                    </div>
                    {options.map((opt, idx) => (
                        <button
                            key={opt.value}
                            type="button"
                            style={{ animationDelay: `${idx * 50}ms` }}
                            onClick={() => { onChange(opt.value); setIsOpen(false); }}
                            className={`w-full px-6 py-4 text-sm flex items-center justify-between hover:bg-gold/10 transition-all duration-300 group/opt anim-rise ${value === opt.value ? 'text-gold bg-gold/5' : 'text-white/60'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${value === opt.value ? 'bg-gold scale-150 shadow-[0_0_8px_rgba(255,184,0,0.8)]' : 'bg-white/20'}`}></div>
                                <span className={`font-black tracking-tight transition-all duration-300 group-hover/opt:translate-x-1 ${value === opt.value ? 'scale-105' : ''}`}>{opt.label}</span>
                            </div>
                            {value === opt.value && (
                                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shadow-inner">
                                    <Icon kind="check" size={14} className="text-gold" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default function ClubPageView({ customer, recommendedProducts, allProducts = [], locale: initialLocale }) {
    const [locale, setLocale] = useState(initialLocale || 'fa');
    const [activeTab, setActiveTab] = useState('overview');
    const [search, setSearch] = useState('');
    const [toast, setToast] = useState({ show: false, title: '', msg: '' });
    const [memIdx, setMemIdx] = useState(0);
    const [isLightbox, setIsLightbox] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Support Form State
    const [form, setForm] = useState({
        name: customer.name || '',
        phone: customer.phone || '',
        topic: 'Technical',
        urgency: 'Medium',
        msg: ''
    });

    const cardRef = useRef(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => { setMounted(true); }, []);

    const t = (k) => I18N_FULL[locale]?.[k] ?? k;
    const isRtl = locale === 'fa' || locale === 'ar';

    const showToast = (title, msg) => {
        setToast({ show: true, title, msg });
        setTimeout(() => setToast({ show: false, title: '', msg: '' }), 5000);
    };

    // Parse JSON / Robust Data Handling
    const milestones = useMemo(() => {
        if (!customer.milestones) return [];
        try {
            const d = typeof customer.milestones === 'string' ? JSON.parse(customer.milestones) : customer.milestones;
            return Array.isArray(d) ? d : [d];
        } catch { return []; }
    }, [customer]);

    const memories = useMemo(() => {
        if (!customer.memories) return [];
        try {
            // Try JSON array
            let d = typeof customer.memories === 'string' && customer.memories.startsWith('[')
                ? JSON.parse(customer.memories)
                : customer.memories;

            // If comma-separated string
            if (typeof d === 'string') {
                d = d.split(',').filter(Boolean).map(url => ({ url }));
            }

            if (!Array.isArray(d)) return [];

            return d.map((m, i) => ({
                url: typeof m === 'string' ? m : m.url,
                cap: m.cap || { fa: `خاطره ${i + 1}`, en: `Memory ${i + 1}`, ar: `ذكرى ${i + 1}` },
                meta: m.meta || { fa: "ثبت شده در فان‌تک", en: "Captured at FUNTEC", ar: "تم الالتقاط في فنتك" }
            }));
        } catch (e) {
            console.error("Memories Parse Error", e);
            return [];
        }
    }, [customer]);

    const memberId = `FT-${(customer.slug || '').toUpperCase().slice(0, 7).padEnd(7, 'X')}-${String(customer.points || 0).slice(-3).padStart(3, '0')}`;
    const productList = activeTab === 'products' ? allProducts : recommendedProducts;
    const filteredProducts = productList.filter(p => !search || p.name?.toLowerCase().includes(search.toLowerCase()));

    const handleSupportSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/service-requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customer_id: customer.id,
                    service_id: 2, // Defaulting to confirmed valid service ID
                    request_title: `${form.topic} - ${form.name}`,
                    request_description: form.msg,
                    priority: form.urgency.toLowerCase(),
                    location: `${customer.park_name || ''} - ${customer.park_location || ''}`
                })
            });

            if (res.ok) {
                showToast(t('toastSaved'), t('toastSuccessSupport') || "Request sent successfully.");
                setForm({ ...form, msg: '' });
            } else {
                showToast("Error", "Could not send request.");
            }
        } catch (err) {
            console.error(err);
            showToast("Error", "Network error.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Tilt Effect Logic
    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;
        const handleMove = (e) => {
            if (e.pointerType === 'touch') return;
            const r = card.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const dx = (e.clientX - cx) / (r.width / 2);
            const dy = (e.clientY - cy) / (r.height / 2);
            card.style.setProperty('--tiltX', `${Math.min(Math.max(-dy * 7, -7), 7)}deg`);
            card.style.setProperty('--tiltY', `${Math.min(Math.max(dx * 7, -7), 7)}deg`);
        };
        const reset = () => {
            card.style.setProperty('--tiltX', `0deg`);
            card.style.setProperty('--tiltY', `0deg`);
        };
        card.addEventListener('pointermove', handleMove);
        card.addEventListener('pointerleave', reset);
        return () => { card.removeEventListener('pointermove', handleMove); card.removeEventListener('pointerleave', reset); };
    }, []);

    const forceDownload = async (url, filename) => {
        try {
            const res = await fetch(url);
            const blob = await res.blob();
            const blobUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(blobUrl);
            showToast(t('toastSaved'), t('toastPhotoSaved'));
        } catch (e) {
            console.error("Download failed", e);
            window.open(url, '_blank');
        }
    };

    const handleDownloadCard = async () => {
        const el = document.getElementById('memberCardWrapper');
        if (!el) return;
        const canvas = await html2canvas(el, { backgroundColor: null, scale: 2 });
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `VIP-Card-${customer.name}.png`;
        link.click();
        showToast(t('toastSaved'), t('toastCardSavedDesc'));
    };

    if (!mounted) return null;

    return (
        <div className="bg-lux no-print text-white min-h-screen" dir={isRtl ? 'rtl' : 'ltr'}>
            <div id="amuseOverlay" aria-hidden="true"></div>
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, rgba(255,184,0,.0), rgba(255,184,0,.8), rgba(99,102,241,.8), rgba(255,184,0,.0))' }}></div>

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

                <header className="fixed top-0 left-0 right-0 z-[100] border-b border-white/5 backdrop-blur-3xl bg-black/60 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
                    <div className="max-w-[1500px] mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-4 sm:gap-8">
                            <div className="relative group p-0.5">
                                <div className="absolute inset-0 bg-gold rounded-2xl blur-md opacity-20 group-hover:opacity-60 transition-opacity"></div>
                                <div className="relative w-10 h-10 sm:w-14 sm:h-14 flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/10 overflow-hidden shadow-inner">
                                    <img src="/logow.webp" alt="Funtec" className="w-full h-full object-contain" />
                                </div>
                            </div>
                            <div className="hidden xs:block leading-[1.1]">
                                <div className="text-xl sm:text-2xl font-black tracking-tighter text-white">FUN<span className="text-gold">TEC</span></div>
                                <div className="text-[10px] text-muted2 font-black uppercase tracking-[0.4em] opacity-60 leading-none mt-1">CUSTOMER CLUB</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 sm:gap-6">
                            <div className="hidden md:flex items-center gap-3 px-5 py-2.5 rounded-full bg-gold/10 border border-gold/30 text-gold shadow-lg shadow-gold/10 scale-90 sm:scale-100">
                                <div className="w-2 h-2 rounded-full bg-gold animate-pulse shadow-[0_0_10px_#FFB800]"></div>
                                <span className="text-[10px] font-black uppercase tracking-widest leading-none">VIP STRATEGIC ACCOUNT</span>
                            </div>

                            <div className="glass-2 border border-white/10 rounded-[20px] p-1 flex items-center gap-1 shadow-2xl">
                                {['fa', 'ar', 'en'].map(l => (
                                    <button
                                        key={l}
                                        onClick={() => setLocale(l)}
                                        className={`px-3 sm:px-5 py-2 rounded-xl text-[10px] font-black transition-all transform active:scale-90 cursor-pointer ${locale === l ? 'bg-gold text-black shadow-lg shadow-gold/30' : 'text-muted hover:text-white'}`}
                                    >
                                        {l.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                            <a href={getUrl(locale, '/')} className="w-10 h-10 sm:w-14 sm:h-14 rounded-[20px] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-500 shadow-xl group cursor-pointer no-underline text-white/40">
                                <Icon kind="chevron" className="rotate-180 group-hover:-translate-x-1 transition-transform" size={20} />
                            </a>
                        </div>
                    </div>
                </header>
                <div className="h-28"></div>

                <section className="mt-8">
                    <div className="glass border border-white/10 rounded-[64px] p-8 lg:p-14 relative overflow-hidden bg-lux shadow-[0_40px_100px_rgba(0,0,0,0.4)]">
                        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/10 blur-[200px] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                        <div className="grid grid-cols-1 lg:grid-cols-[450px_1fr] gap-12 lg:gap-20 items-center relative z-10">
                            <div className="anim-rise">
                                <div className="relative group flex flex-col items-center">
                                    <div className="w-full rounded-[48px] overflow-hidden border border-white/10 bg-black/40 aspect-[4/5] shadow-2xl group-hover:shadow-gold/20 transition-shadow duration-[1.5s] ring-1 ring-white/5">
                                        <img src={customer.image_url || 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=1200'} alt={customer.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-[3s]" />
                                    </div>
                                    <div className="absolute -bottom-8 w-[90%] glass-2 border border-gold/30 rounded-[32px] p-6 shadow-2xl flex items-center justify-between hover:border-gold transition-colors backdrop-blur-3xl">
                                        <div>
                                            <div className="text-[10px] font-black text-gold/60 uppercase tracking-widest mb-1">PARTNER STATUS</div>
                                            <div className="text-xl font-black text-white">{customer.name}</div>
                                        </div>
                                        <button 
                                            onClick={handleDownloadCard} 
                                            title="Download VIP Card"
                                            className="w-14 h-14 rounded-2xl bg-gold text-black flex items-center justify-center hover:scale-110 active:scale-95 transition shadow-lg shadow-gold/20 cursor-pointer border-none outline-none"
                                        >
                                            <Icon kind="download" size={24} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="flex flex-col justify-between">
                                <div>
                                    <div className="flex flex-col sm:flex-row sm:justify-between items-start gap-4">
                                        <div className="max-w-2xl">
                                            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05]">{customer.name}</h1>
                                            <p className="mt-4 text-lg sm:text-xl text-muted leading-relaxed">{t('heroTagline')}</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <div className="glass border border-white/10 rounded-2xl px-4 py-2 text-xs font-bold text-muted2 whitespace-nowrap">
                                                {t('lblMemberSince')} · <span className="text-white">{fmtDate(customer.created_at, locale) || '2024'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                                        {[
                                            { l: t('lblPark'), v: pl(customer.park_name, locale), i: 'park' },
                                            { l: t('lblLocation'), v: pl(customer.park_location, locale), i: 'loc' }
                                        ].map((x, i) => (
                                            <div key={i} className="glass border border-white/10 rounded-3xl p-5 hover:border-white/20 transition-all">
                                                <div className="flex items-center gap-2 text-[10px] font-bold text-muted2 uppercase tracking-widest mb-3">
                                                    <span className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"><Icon kind={x.i} size={14} /></span>
                                                    <span>{x.l}</span>
                                                </div>
                                                <div className="font-black text-lg truncate">{x.v}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-10 flex flex-wrap gap-3 justify-center">
                                    <button onClick={() => setActiveTab('products')} className="btn-shine btn-primary px-8 py-5 rounded-2xl font-black transition text-lg cursor-pointer">
                                        {t('btnScrollPicks')} <span className="mx-2 opacity-60">· {allProducts.length}</span>
                                    </button>
                                    <button onClick={() => setActiveTab('support')} className="btn-secondary px-8 py-5 rounded-2xl font-black transition text-lg cursor-pointer">
                                        {t('btnOpenSupport')}
                                    </button>
                                    <button onClick={() => setActiveTab('offers')} className="btn-secondary px-8 py-5 rounded-2xl font-black transition text-lg cursor-pointer">
                                        {t('tabOffers')} <span className="mx-2 opacity-60">· {recommendedProducts.length}</span>
                                    </button>
                                </div>

                                {/* Trust Row */}
                                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                                    {[1, 2, 3].map(n => (
                                        <div key={n} className="glass-2 border border-white/10 rounded-[32px] p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 hover:border-gold/40 hover:bg-gold/5 transition-all duration-500 group cursor-default shadow-xl transform hover:-translate-y-1">
                                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 bg-white/5 text-gold group-hover:bg-gold group-hover:text-black transition-all duration-500 shadow-lg group-hover:shadow-gold/30 shrink-0 transform group-hover:rotate-6">
                                                <Icon kind={n === 1 ? 'spark' : n === 2 ? 'check' : 'shield'} size={24} />
                                            </div>
                                            <div className="text-center sm:text-left">
                                                <div className="font-black text-lg tracking-tight mb-2 group-hover:text-gold transition-colors">{t(`trust${n}Title`)}</div>
                                                <div className="text-sm text-muted opacity-60 leading-relaxed group-hover:opacity-100 transition-opacity">{t(`trust${n}Desc`)}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* TABS (Full Fidelity) */}
                <section className="mt-8 anim-rise anim-delay-2">
                    <div className="glass-2 edge-glow rounded-[44px] p-6 sm:p-8">
                        <div className="flex justify-center mb-8">
                            <div className="flex flex-wrap gap-2 justify-center">
                                {['overview', 'perks', 'products', 'memories', 'offers', 'support'].map(tab => (
                                    <button key={tab} onClick={() => setActiveTab(tab)}
                                        className={`px-5 py-3.5 rounded-2xl text-sm font-black transition cursor-pointer ${activeTab === tab ? 'bg-gold text-black shadow-lg shadow-gold/20' : 'btn-secondary text-muted hover:text-white'}`}>
                                        {t(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* PANEL AREA */}
                        <div className="anim-rise">
                            {activeTab === 'overview' && (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                    <div className="glass border border-white/5 rounded-[48px] p-8 sm:p-16 relative overflow-hidden group">
                                        <div className="absolute top-0 left-0 w-80 h-80 bg-gold/10 blur-[130px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                                        <div className="relative z-10">
                                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                                                <div>
                                                    <div className="text-[10px] font-black text-gold uppercase tracking-[0.4em] mb-4">MILESTONES & ACHIEVEMENTS</div>
                                                    <h2 className="text-4xl sm:text-6xl font-black tracking-tighter leading-none bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent">{t('journeyTitle')}</h2>
                                                </div>
                                                <div className="badge py-3 px-8 text-xl bg-gold/20 text-gold border-gold/40 shadow-2xl shadow-gold/10">
                                                    <Icon kind="star" size={24} /> 4.9/5
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                {milestones.length > 0 ? milestones.map((m, i) => (
                                                    <div key={i} className="rounded-[40px] border border-white/5 bg-white/3 p-10 flex flex-col gap-8 hover:border-gold/40 hover:bg-gold/5 transition-all duration-700 group/item cursor-default shadow-xl">
                                                        <div className="w-20 h-20 rounded-[30px] border border-white/10 flex items-center justify-center bg-white/5 text-gold group-hover/item:bg-gold group-hover/item:text-black transition-all duration-700 shadow-xl group-hover/item:shadow-gold/40 group-hover/item:scale-110">
                                                            <Icon kind={m.icon || 'zap'} size={36} />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="flex justify-between items-baseline gap-4 mb-4">
                                                                <span className="font-black text-3xl tracking-tight group-hover/item:text-gold transition-colors">{pl(m.title, locale)}</span>
                                                                <span className="text-[10px] font-black text-muted2 uppercase tracking-widest opacity-40">{m.date}</span>
                                                            </div>
                                                            <p className="text-lg text-muted leading-relaxed group-hover/item:text-white/80 transition-colors">{pl(m.desc, locale)}</p>
                                                        </div>
                                                    </div>
                                                )) : (
                                                    <div className="col-span-2 py-32 text-center glass border border-white/5 rounded-[40px] opacity-20 italic">
                                                        <Icon kind="box" size={64} className="mx-auto mb-6" />
                                                        <div className="text-2xl font-black">{t('noMilestones')}</div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-10">
                                        <div className="glass border border-gold/30 rounded-[48px] p-8 sm:p-14 bg-gradient-to-br from-gold/10 via-transparent to-transparent relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 blur-[120px] rounded-full group-hover:bg-gold/20 transition-all duration-1000"></div>
                                            <div className="relative z-10">
                                                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-black tracking-widest uppercase mb-10">
                                                    <Icon kind="spark" size={20} /> STRATEGIC RECOMMENDATION
                                                </div>
                                                <h3 className="text-4xl sm:text-5xl font-black tracking-tighter leading-tight mb-8 text-white">
                                                    {pl({
                                                        fa: `چشم‌انداز رشد مجموعه ${customer.park_name || 'شما'}`,
                                                        en: `Growth Horizon for ${customer.park_name || 'Your Park'}`,
                                                        ar: `آفاق النمو لمتنزه ${customer.park_name || 'الخاص بك'}`
                                                    }, locale)}
                                                </h3>
                                                <p className="text-xl text-muted leading-relaxed mb-12 opacity-80 border-l-2 border-gold/30 pl-8">
                                                    {pl({
                                                        fa: "طبق آخرین بررسی‌های فنی و نیازسنجی بازار، پیشنهاد ما برای افزایش بهره‌وری مجموعه شما، تمرکز بر «تکنولوژی واقعیت افزوده گروهی» است که می‌تواند جذابیت پارک را برای مخاطب نوجوان تا ۴۰٪ بهبود بخشد.",
                                                        en: "Based on recent technical surveys, we recommend integrating 'Group AR Tech' to your park. This strategically targets the teenage demographic, potentially boosting dwell time by 40%.",
                                                        ar: "بناءً على الدراسات الفنية الأخيرة، نوصي بدمج 'تقنية الواقع المعزز الجماعي' في متنزهك. هذا يستهدف بشكل استراتيجي فئة المراهقين، مما يعزز وقت الإقامة بنسبة 40٪."
                                                    }, locale)}
                                                </p>
                                                <button onClick={() => setActiveTab('products')} className="btn-shine btn-primary px-14 py-6 rounded-[32px] font-black text-xl transition transform hover:-translate-y-1 shadow-2xl shadow-gold/30">
                                                    {t('btnFocusPicks')}
                                                </button>
                                            </div>
                                        </div>

                                            <div className="relative group">
                                                <div id="memberCardWrapper" className="w-full rounded-[48px] border border-white/20 relative shadow-[0_50px_100px_rgba(0,0,0,0.8)] aspect-[1.58/1] p-10 sm:p-14 flex flex-col justify-between overflow-hidden group" style={{ background: 'linear-gradient(135deg, #121214, #080809, #000000)' }}>
                                                    <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity" style={{ backgroundImage: 'linear-gradient(rgba(255, 184, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 184, 0, 0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                                                    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] blur-[150px] rounded-full group-hover:bg-gold/10 transition-all duration-[2s]" style={{ backgroundColor: 'rgba(255, 184, 0, 0.05)' }}></div>
                                                    <div className="relative z-10 flex justify-between items-start">
                                                        <div>
                                                            <div className="text-4xl sm:text-5xl font-black tracking-tighter" style={{ color: '#ffffff' }}>FUN<span style={{ color: '#FFB800' }}>TEC</span></div>
                                                            <div className="text-[8px] font-black uppercase tracking-[0.5em] mt-2 opacity-60" style={{ color: '#FFB800' }}>Strategic Partner</div>
                                                        </div>
                                                        <div className="w-20 h-16 rounded-[20px] border border-white/20 flex flex-col p-3 justify-between overflow-hidden shadow-2xl relative" style={{ background: 'linear-gradient(135deg, rgba(255, 184, 0, 0.4), rgba(255, 184, 0, 0.05))', borderColor: 'rgba(255, 184, 0, 0.3)' }}>
                                                            <div className="absolute inset-0 animate-pulse" style={{ backgroundColor: 'rgba(255, 184, 0, 0.1)' }}></div>
                                                            <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: 'rgba(255, 184, 0, 0.4)' }}></div>
                                                            <div className="w-2/3 h-1.5 rounded-full" style={{ backgroundColor: 'rgba(255, 184, 0, 0.4)' }}></div>
                                                            <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: 'rgba(255, 184, 0, 0.4)' }}></div>
                                                        </div>
                                                    </div>
                                                    <div className="relative z-10">
                                                        <div className="text-[10px] font-black tracking-[0.6em] uppercase mb-4 sm:mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>VIP IDENTIFIER</div>
                                                        <div className="text-4xl sm:text-5xl font-mono tracking-[0.2em] font-black mb-8 sm:mb-12" style={{ color: 'rgba(255, 184, 0, 0.9)', textShadow: '0 10px 20px rgba(0,0,0,0.5)' }}>
                                                            4420 • {customer.id?.toString().padStart(4, '0') || '7821'} • 0001
                                                        </div>
                                                        <div className="flex justify-between items-end">
                                                            <div className="flex-1 min-w-0 pr-8">
                                                                <div className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-60" style={{ color: '#64748b' }}>ACCOUNT HOLDER</div>
                                                                <div className="text-2xl sm:text-3xl font-black tracking-widest uppercase truncate" style={{ color: '#ffffff' }}>{customer.name}</div>
                                                            </div>
                                                            <div className="text-right shrink-0">
                                                                <div className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-60" style={{ color: '#64748b' }}>MEMBER SINCE</div>
                                                                <div className="text-2xl font-black font-mono" style={{ color: '#ffffff' }}>{new Date(customer.created_at).getFullYear()}</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-2 border border-white/10 px-6 py-2 rounded-full text-[10px] font-black text-gold/60 uppercase tracking-widest shadow-2xl">
                                                Digital Passport Active
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'products' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filteredProducts.map(p => (
                                        <a href={getUrl(locale, `/products/${p.slug}`)} key={p.id} className="glass border border-white/5 rounded-[48px] p-8 flex flex-col hover:border-gold/40 transition-all duration-500 group shadow-2xl no-underline transform hover:-translate-y-3 hover:scale-[1.02]">
                                            <div className="rounded-[40px] overflow-hidden aspect-video bg-white/3 border border-white/5 relative mb-8">
                                                <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1400'} className="w-full h-full object-cover group-hover:scale-110 transition duration-[2s]" />
                                                <div className="absolute top-6 right-6 badge bg-black/60 backdrop-blur-3xl border-white/10 text-[10px] py-2 px-5 font-black">#VIP_ACCESS</div>
                                            </div>
                                            <div className="flex-1 text-white">
                                                <div className="text-[10px] font-black text-gold opacity-50 group-hover:opacity-100 uppercase tracking-[0.3em] mb-3 transition-all duration-500">{p.category || 'Premium Standard'}</div>
                                                <h3 className="text-3xl font-black group-hover:text-gold transition-colors duration-500 tracking-tight">{p.name}</h3>
                                                <p className="mt-6 text-muted text-lg leading-relaxed line-clamp-3 opacity-60 group-hover:opacity-100 transition-opacity duration-500">{p.short_description || p.description}</p>
                                            </div>
                                            <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
                                                <span className="text-white opacity-40 group-hover:text-gold group-hover:opacity-100 font-black text-sm tracking-[0.2em] flex items-center gap-3 transition-all duration-500 uppercase">
                                                    {t('lblViewDetails')}
                                                    <Icon kind="chevron" size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
                                                </span>
                                                <div className="w-16 h-16 rounded-[22px] bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white group-hover:border-gold transition-all duration-700 transform group-hover:scale-115 group-hover:rotate-[360deg] shadow-xl group-hover:shadow-gold/40">
                                                    <Icon kind="zap" size={24} />
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'perks' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {PERKS_DATA.map((perk, i) => (
                                        <div key={i} className="glass-2 border border-white/10 rounded-[56px] p-12 hover:border-gold/60 transition-all duration-700 group relative overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] flex flex-col items-center text-center anim-rise h-full" style={{ animationDelay: `${i * 150}ms` }}>
                                            <div className="absolute -top-20 -right-20 w-80 h-80 bg-gold/5 rounded-full group-hover:scale-150 group-hover:bg-gold/15 transition-all duration-1000 blur-3xl"></div>
                                            <div className="w-32 h-32 rounded-[40px] border border-gold/20 flex items-center justify-center bg-gold/5 text-gold mb-12 shadow-2xl group-hover:scale-110 group-hover:shadow-gold/40 group-hover:bg-gold group-hover:text-black transition-all duration-500 transform-gpu group-hover:rotate-6">
                                                <Icon kind={perk.icon} size={48} />
                                            </div>
                                            <h3 className="text-4xl font-black mb-6 tracking-tighter text-white group-hover:text-gold transition-colors duration-500">{pl(perk.title, locale)}</h3>
                                            <p className="text-xl text-muted leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity duration-500 max-w-[320px]">{pl(perk.desc, locale)}</p>
                                            <div className="mt-12 h-1.5 w-16 bg-white/5 group-hover:bg-gold group-hover:w-40 transition-all duration-700 rounded-full shadow-[0_0_20px_rgba(255,184,0,0)] group-hover:shadow-gold/50"></div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'memories' && (
                                memories.length > 0 ? (
                                    <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_.8fr] gap-6">
                                        <div className="rounded-[44px] overflow-hidden border border-white/10 bg-black/40 relative group cursor-pointer shadow-2xl aspect-[16/9]" onClick={() => setIsLightbox(true)}>
                                            <img src={memories[memIdx]?.url} className="w-full h-full object-cover group-hover:scale-105 transition duration-[2s]" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end pb-12">
                                                <span className="btn-primary px-8 py-4 rounded-3xl font-black text-base shadow-2xl shadow-gold/20 flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"><Icon kind="external" size={20} /> {t('memFullscreen')}</span>
                                            </div>
                                            <div className="absolute top-8 left-8 badge bg-black/50 backdrop-blur-xl border-white/10 p-4 font-black text-lg">
                                                {memIdx + 1} / {memories.length}
                                            </div>
                                        </div>
                                        <div className="glass border border-white/10 rounded-[44px] p-8 flex flex-col justify-between shadow-2xl">
                                            <div>
                                                <h3 className="text-2xl font-black mb-3">{pl(memories[memIdx]?.cap, locale)}</h3>
                                                <p className="text-lg text-muted opacity-70 mb-8">{pl(memories[memIdx]?.meta, locale)}</p>
                                            </div>
                                            <div className="space-y-4">
                                                <div className="text-xs text-muted2 font-bold uppercase tracking-widest">{t('memThumbsLbl')}</div>
                                                <div className="grid grid-cols-4 gap-3">
                                                    {memories.map((m, i) => (
                                                        <button key={i} onClick={() => setMemIdx(i)} className={`aspect-square rounded-xl overflow-hidden border-2 transition ${memIdx === i ? 'border-gold' : 'border-transparent opacity-40 hover:opacity-100 cursor-pointer'}`}>
                                                            <img src={m.url} className="w-full h-full object-cover" />
                                                        </button>
                                                    ))}
                                                </div>
                                                <button 
                                                    onClick={() => forceDownload(memories[memIdx]?.url, `Funtec-Memory-${memIdx + 1}.jpg`)} 
                                                    className="btn-shine btn-primary w-full py-5 rounded-2xl font-black text-sm text-center no-underline flex items-center justify-center gap-2 cursor-pointer border-none outline-none"
                                                >
                                                    {t('memDownload')}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="glass border border-white/5 rounded-[44px] p-20 text-center opacity-30">
                                        <Icon kind="box" size={48} className="mx-auto mb-4" />
                                        <div className="text-xl font-black">{t('noMilestones')}</div>
                                    </div>
                                )
                            )}

                            {activeTab === 'offers' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {recommendedProducts.map(p => (
                                        <a href={getUrl(locale, `/products/${p.slug}`)} key={p.id} className="glass border border-white/5 rounded-[48px] p-8 flex flex-col hover:border-gold/40 transition-all duration-500 group shadow-2xl no-underline transform hover:-translate-y-3 hover:scale-[1.02]">
                                            <div className="rounded-[40px] overflow-hidden aspect-video bg-white/3 border border-white/5 relative mb-8">
                                                <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1400'} className="w-full h-full object-cover group-hover:scale-110 transition duration-[2s]" />
                                                <div className="absolute top-6 right-6 badge bg-gold text-black border-none text-[10px] py-2 px-5 font-black uppercase tracking-widest shadow-xl shadow-gold/20">#VIP_PICK</div>
                                            </div>
                                            <div className="flex-1 text-white">
                                                <div className="text-[10px] font-black text-gold opacity-50 group-hover:opacity-100 uppercase tracking-[0.3em] mb-3 transition-all duration-500">{p.category || 'Featured'}</div>
                                                <h3 className="text-3xl font-black group-hover:text-gold transition-colors duration-500 tracking-tight">{p.name}</h3>
                                                <p className="mt-6 text-muted text-lg leading-relaxed line-clamp-3 opacity-60 group-hover:opacity-100 transition-opacity duration-500">{p.short_description || p.description}</p>
                                            </div>
                                            <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
                                                <span className="text-white opacity-40 group-hover:text-gold group-hover:opacity-100 font-black text-sm tracking-[0.2em] flex items-center gap-3 transition-all duration-500 uppercase">
                                                    {t('lblViewDetails')}
                                                    <Icon kind="chevron" size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
                                                </span>
                                                <div className="w-16 h-16 rounded-[22px] bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white group-hover:border-gold transition-all duration-700 transform group-hover:scale-115 group-hover:rotate-[360deg] shadow-xl group-hover:shadow-gold/40">
                                                    <Icon kind="zap" size={24} />
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'support' && (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="glass border border-white/5 rounded-[40px] p-8 sm:p-10 shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] pointer-events-none"></div>
                                        <div className="flex justify-between items-start mb-10 relative z-10">
                                            <div>
                                                <h2 className="text-4xl font-black tracking-tighter">{t('supportTitle')}</h2>
                                                <p className="text-muted mt-3 text-lg">{t('supportDesc')}</p>
                                            </div>
                                            <div className="badge py-2 px-5 shadow-xl shadow-gold/10 bg-gold/20 text-gold border-gold/30 font-black">SLA ≤ 2h</div>
                                        </div>
                                        <div className="space-y-6 relative z-10">
                                            <div className="text-[10px] text-muted2 font-black uppercase tracking-[0.3em] opacity-60">{t('faqTitle')}</div>
                                            {FAQ_DATA.map((f, i) => (
                                                <div key={i} className="p-8 rounded-[32px] bg-white/2 border border-white/5 hover:border-gold/30 transition-all duration-300 group">
                                                    <div className="font-black text-xl text-gold/80 group-hover:text-gold mb-4 flex items-center gap-3 transition-colors">
                                                        <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center"><Icon kind="info" size={16} /></div>
                                                        {pl(f.q, locale)}
                                                    </div>
                                                    <div className="text-lg text-muted leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity pr-11">{pl(f.a, locale)}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="rounded-[40px] overflow-hidden border border-white/10 bg-black/40 p-8 sm:p-14 shadow-2xl relative group">
                                        <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
                                        <h3 className="text-3xl sm:text-4xl font-black tracking-tighter mb-4 text-center">{t('formTitle')}</h3>
                                        <p className="text-muted mb-12 text-center text-lg">{t('formDesc')}</p>

                                        <form className="space-y-10 max-w-3xl mx-auto" onSubmit={handleSupportSubmit}>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                                <div className="relative group/field">
                                                    <div className="absolute -inset-1 bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-focus-within/field:opacity-100 transition-opacity rounded-3xl blur-md"></div>
                                                    <input
                                                        id="form-name"
                                                        className="peer w-full glass-2 border border-white/10 rounded-3xl px-8 py-7 outline-none focus:border-gold focus:ring-4 focus:ring-gold/10 transition-all text-lg font-bold placeholder-transparent bg-black/40"
                                                        placeholder={t('formName')}
                                                        value={form.name}
                                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                                    />
                                                    <label htmlFor="form-name" className="absolute right-8 top-1/2 -translate-y-1/2 text-base font-black text-white/40 peer-focus:-top-4 peer-focus:right-6 peer-focus:text-gold peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:right-6 peer-[:not(:placeholder-shown)]:text- gold peer-[:not(:placeholder-shown)]:text-xs transition-all pointer-events-none uppercase tracking-widest bg-[#0a0a0b] px-3 rounded-full border border-transparent peer-focus:border-gold/20 peer-[:not(:placeholder-shown)]:border-gold/20">
                                                        {t('formName')}
                                                    </label>
                                                </div>

                                                <div className="relative group/field">
                                                    <div className="absolute -inset-1 bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-focus-within/field:opacity-100 transition-opacity rounded-3xl blur-md"></div>
                                                    <input
                                                        id="form-phone"
                                                        className="peer w-full glass-2 border border-white/10 rounded-3xl px-8 py-7 outline-none focus:border-gold focus:ring-4 focus:ring-gold/10 transition-all text-lg font-bold placeholder-transparent bg-black/40"
                                                        placeholder={t('formPhone')}
                                                        value={form.phone}
                                                        onChange={e => setForm({ ...form, phone: e.target.value })}
                                                    />
                                                    <label htmlFor="form-phone" className="absolute right-8 top-1/2 -translate-y-1/2 text-base font-black text-white/40 peer-focus:-top-4 peer-focus:right-6 peer-focus:text-gold peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:right-6 peer-[:not(:placeholder-shown)]:text-gold peer-[:not(:placeholder-shown)]:text-xs transition-all pointer-events-none uppercase tracking-widest bg-[#0a0a0b] px-3 rounded-full border border-transparent peer-focus:border-gold/20 peer-[:not(:placeholder-shown)]:border-gold/20">
                                                        {t('formPhone')}
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                                <CustomSelect
                                                    label={t('formTopic')}
                                                    value={form.topic}
                                                    IconKind="search"
                                                    onChange={v => setForm({ ...form, topic: v })}
                                                    options={[
                                                        { value: 'Technical', label: 'Technical' },
                                                        { value: 'Sales', label: 'Sales' },
                                                        { value: 'Cooperation', label: 'Cooperation' }
                                                    ]}
                                                    t={t}
                                                />
                                                <CustomSelect
                                                    label={t('formUrgency')}
                                                    value={form.urgency}
                                                    IconKind="chart"
                                                    onChange={v => setForm({ ...form, urgency: v })}
                                                    options={[
                                                        { value: 'Low', label: 'Low' },
                                                        { value: 'Medium', label: 'Medium' },
                                                        { value: 'High', label: 'High' }
                                                    ]}
                                                    t={t}
                                                />
                                            </div>

                                            <div className="relative group/field">
                                                <div className="absolute -inset-1 bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-focus-within/field:opacity-100 transition-opacity rounded-[32px] blur-md"></div>
                                                <textarea
                                                    id="form-msg"
                                                    className="peer w-full glass-2 border border-white/10 rounded-[32px] px-8 py-8 outline-none focus:border-gold focus:ring-4 focus:ring-gold/10 transition-all text-lg font-bold placeholder-transparent min-h-[180px] resize-none bg-black/40"
                                                    placeholder={t('formMsg')}
                                                    value={form.msg}
                                                    onChange={e => setForm({ ...form, msg: e.target.value })}
                                                    required
                                                ></textarea>
                                                <label htmlFor="form-msg" className="absolute right-8 top-8 text-base font-black text-white/40 peer-focus:-top-4 peer-focus:right-6 peer-focus:text-gold peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:right-6 peer-[:not(:placeholder-shown)]:text-gold peer-[:not(:placeholder-shown)]:text-xs transition-all pointer-events-none uppercase tracking-widest bg-[#0a0a0b] px-3 rounded-full border border-transparent peer-focus:border-gold/20 peer-[:not(:placeholder-shown)]:border-gold/20">
                                                    {t('formMsg')}
                                                </label>
                                            </div>

                                            <div className="flex flex-col items-center gap-6 pt-4">
                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className={`w-full max-w-md btn-shine btn-primary py-7 rounded-[32px] font-black text-xl uppercase transition-all transform hover:-translate-y-1 active:scale-95 shadow-2xl shadow-gold/20 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                                >
                                                    {isSubmitting ? '...' : t('btnSend')}
                                                </button>
                                                <p className="text-[10px] text-muted2 font-black uppercase tracking-[0.3em] opacity-40 italic">{t('privacyNote')}</p>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* CTA (Redesigned Modern Adventure) */}
                <section className="mt-12 anim-rise anim-delay-3 pb-20">
                    <div className="edge-glow-modern rounded-[48px] p-10 sm:p-14 relative overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.15),transparent_70%)]"></div>
                        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-black tracking-widest mb-8 uppercase">
                                <Icon kind="zap" size={14} /> {t('ctaBadge')}
                            </div>
                            <h2 className="text-4xl sm:text-7xl font-black tracking-tighter leading-tight mb-8">
                                {t('ctaTitle')}
                            </h2>
                            <p className="text-xl text-muted leading-relaxed opacity-80 mb-12 max-w-2xl">
                                {t('ctaDesc')}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                                <button className="btn-shine btn-primary px-12 py-6 rounded-3xl font-black text-xl transition transform hover:-translate-y-1 cursor-pointer">
                                    {t('footerCatalog')}
                                </button>
                                <button onClick={() => { navigator.clipboard.writeText(window.location.href); showToast(t('toastCopied'), t('toastLinkCopied')); }} className="btn-secondary px-12 py-6 rounded-3xl font-black text-xl transition transform hover:-translate-y-1 cursor-pointer">
                                    {t('footerShare')}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* TOAST SYSTEM (Lux) */}
            <div className={`fixed bottom-8 right-8 z-[150] transition-all duration-700 transform ${toast.show ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'}`}>
                <div className="glass-2 edge-glow rounded-[28px] px-8 py-5 flex items-center gap-5 shadow-2xl border-gold/25 w-full max-w-sm">
                    <div className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center text-gold"><Icon kind="check" size={24} /></div>
                    <div>
                        <div className="font-black text-base text-white">{toast.title}</div>
                        <div className="text-sm font-medium text-muted opacity-80 mt-1">{toast.msg}</div>
                    </div>
                    <button onClick={() => setToast({ show: false })} className="ml-auto opacity-30 hover:opacity-100 cursor-pointer p-2"><Icon kind="x" size={20} /></button>
                </div>
            </div>

            {/* LIGHTBOX (Lux) */}
            {isLightbox && memories[memIdx] && (
                <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-6 sm:p-12 reveal in">
                    <button onClick={() => setIsLightbox(false)} className="absolute top-10 right-10 glass w-14 h-14 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer z-[10]"><Icon kind="x" size={28} /></button>
                    <div className="max-w-[1200px] w-full relative">
                        <img src={memories[memIdx].url} className="w-full h-auto max-h-[85vh] rounded-[48px] shadow-2xl border border-white/10" />
                        <div className="absolute bottom-[-60px] left-0 right-0 text-center">
                            <h4 className="text-2xl font-black">{pl(memories[memIdx].cap, locale)}</h4>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}