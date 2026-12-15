"use client"

import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, lazy, Suspense, memo } from 'react'
import dynamic from 'next/dynamic'
import { Phone, X, Lock, CheckCircle, Package } from 'lucide-react'
import './EscapeRoomPage.css'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'

import { motion, AnimatePresence } from 'framer-motion'

// Helper function to highlight keywords in text
const highlightText = (text) => {
    const keywords = [
        'فان‌تک', 'FunTec',
        'اتاق فرار', 'Escape Room', 'escape room',
        'پازل', 'puzzle', 'معما',
        'هوشمند', 'smart', 'intelligent',
        'الکترونیکی', 'electronic', 'دیجیتال',
        'مکانیکی', 'mechanical',
        'سناریو', 'scenario', 'داستان',
        'تکنولوژی', 'technology',
        'کنترل', 'control',
        'سیستم', 'system',
        'طراحی', 'design',
        'تجهیزات', 'equipment'
    ];
    let highlightedText = text;

    // Sort keywords by length (longest first) to avoid partial matches
    keywords.sort((a, b) => b.length - a.length);

    keywords.forEach(keyword => {
        const regex = new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        highlightedText = highlightedText.replace(regex, '<strong class="highlight-keyword">$1</strong>');
    });

    return highlightedText;
}



const EscapeRoomPage = ({ locale = 'fa' }) => {
    const { t } = useTranslation('home')
    const { t: tProducts } = useTranslation('products')
    const sectionRefs = useRef({})
    const [showPhoneModal, setShowPhoneModal] = useState(false)
    const [isMounted, setIsMounted] = useState(false)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768)
        }
        checkMobile()
        window.addEventListener('resize', checkMobile, { passive: true })
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    // Optimized Scroll Observer (Fixed version)
    useEffect(() => {
        if (!isMounted) return

        // Simply add visible class to all sections immediately
        Object.values(sectionRefs.current).forEach((ref) => {
            if (ref && typeof ref.classList?.add === 'function') {
                ref.classList.add('visible')
            }
        })
    }, [isMounted])

    const content = {
        fa: {
            heroTitle: 'طراحی و ساخت اتاق فرار',
            heroSubtitle: 'اجرای تخصصی اتاق فرار با سناریوهای اختصاصی و تجهیزات تمام الکترونیک',
            heroDescription: 'فان‌تک | بزرگترین طراح و مجری اتاق‌های فرار مکانیزه و هوشمند در ایران',
            cta: 'مشاهده کاتالوگ',
            ctaSecondary: 'تماس با واحد فروش',

            aboutTitle: 'اتاق فرار چیست؟ سفری به دنیای معما و هیجان',
            aboutText: `
                <p><strong>اتاق فرار (Escape Room)</strong> یا اسکیپ روم، یک بازی ماجراجویی فیزیکی و ذهنی است که در آن بازیکنان در قالب یک تیم، وارد محیطی با تم و داستان مشخص می‌شوند. هدف بازی ساده اما چالش‌برانگیز است: با استفاده از سرنخ‌ها، حل معماها و پردازش اطلاعات محیطی، راه خروج را در زمان محدود (معمولاً ۶۰ تا ۹۰ دقیقه) پیدا کنید.</p>
                
                <p>اما اتاق‌های فرار طراحی شده توسط <strong>فان‌تک</strong> فراتر از قفل و کلیدهای معمولی هستند. ما با تلفیق هنر سناریونویسی، دکوراسیون سینمایی و تکنولوژی‌های پیشرفته الکترونیکی (IoT)، نسل جدیدی از اسکیپ روم‌ها را خلق می‌کنیم که بازیکنان را در عمق داستان غرق می‌کند. در اتاق‌های ما، دیوارها حرکت می‌کنند، اشیاء با اراده شما جابجا می‌شوند و هر تصمیم شما می‌تواند پایان داستان را تغییر دهد.</p>

                <h3>چرا اتاق فرار پرطرفدارترین تفریح گروهی است؟</h3>
                <p>در دنیای دیجیتال امروز، اتاق فرار فرصتی کمیاب برای تعامل واقعی، کار تیمی و تجربه هیجان در دنیای فیزیکی است. این بازی مهارت‌های حل مسئله، مدیریت بحران و ارتباط موثر را در بازیکنان تقویت می‌کند. به همین دلیل، علاوه بر گروه‌های دوستانه و خانوادگی، بسیاری از شرکت‌های بزرگ از اتاق فرار برای جلسات تیم‌سازی (Team Building) و ارزیابی کارکنان خود استفاده می‌کنند.</p>

                <h3>تفاوت اسکیپ روم‌های فان‌تک: جادوی تکنولوژی</h3>
                <p>وجه تمایز اصلی پروژه‌های فان‌تک، هوشمندسازی تمام‌عیار است. ما با حذف قفل‌های مکانیکی خسته‌کننده و جایگزینی آن‌ها با سنسورهای نامرئی، قفل‌های مگنتیک و مکانیزم‌های رباتیک، "جادو" را به بازی اضافه می‌کنیم. سیستم کنترل مرکزی اختصاصی ما به گیم‌مستر اجازه می‌دهد تا بر تمام اجزای اتاق (نور، صدا، قفل‌ها، افکت‌های ویژه) نظارت کامل داشته باشد و روند بازی را بر اساس عملکرد تیم مدیریت کند.</p>
            `,

            whyChooseTitle: 'چرا سرمایه‌گذاران موفق فان‌تک را انتخاب می‌کنند؟',
            whyChoose: [
                {
                    title: 'سیستم مدیریت بازی یکپارچه (Game Master Panel)',
                    desc: 'نرم‌افزار اختصاصی کاملاً فارسی برای کنترل دقیق زمان، پخش خودکار هینت (راهنمایی) صوتی و تصویری، کنترل نور و صدا، و ریست کردن اتاق تنها با یک کلیک.'
                },
                {
                    title: 'سناریوهای اورجینال و اختصاصی',
                    desc: 'تیم نویسندگان خلاق ما برای هر پروژه یک داستان منحصر‌به‌فرد با شخصیت‌پردازی دقیق و پایان‌بندی‌های متعدد طراحی می‌کنند تا اتاق شما نمونه مشابهی نداشته باشد.'
                },
                {
                    title: 'تجهیزات الکترونیکی صنعتی و بادوام',
                    desc: 'استفاده از بردهای الکترونیکی طراحی شده توسط مهندسین فان‌تک با قطعات صنعتی که برای کارکرد ۲۴ ساعته و شرایط سخت بازی‌های ترسناک مقاوم‌سازی شده‌اند.'
                },
                {
                    title: 'دکوراسیون و فضاسازی سینمایی',
                    desc: 'تیم هنری ما با استفاده از متریال‌های حرفه‌ای و تکنیک‌های پتینه‌کاری، فضایی کاملاً واقعی و باورپذیر (از یک کلبه متروکه تا سفینه فضایی) را خلق می‌کنند.'
                },
                {
                    title: 'گارانتی و خدمات پس از فروش واقعی',
                    desc: '۱۸ ماه گارانتی تعویض بی قید و شرط برای تمام قطعات الکترونیکی و مکانیکی، به همراه ۵ سال خدمات پس از فروش و تامین قطعات.'
                },
                {
                    title: 'مشاوره کسب‌وک و مارکتینگ',
                    desc: 'ما فقط سازنده نیستیم؛ مشاور شما در انتخاب لوکیشن، قیمت‌گذاری بلیط، استراتژی تبلیغات و آموزش پرسنل برای رسیدن به بیشترین سوددهی هستیم.'
                }
            ],

            specsTitle: 'مشخصات فنی و استانداردهای اجرایی',
            specs: [
                { label: 'ظرفیت استاندارد', value: '۴ تا ۱۰ نفر', icon: '👥' },
                { label: 'زمان بازی', value: '۶۰ تا ۱۰۰ دقیقه', icon: '⏱️' },
                { label: 'تعداد معما', value: '۱۵ تا ۳۰ (قابل تنظیم)', icon: '🧩' },
                { label: 'درجه سختی', value: 'داینامیک (هوشمند)', icon: '⚙️' },
                { label: 'سیستم کنترل', value: 'PLC / Microcontroller', icon: '🖥️' },
                { label: 'سیستم نظارتی', value: 'IP Camera + Mic', icon: '📹' },
                { label: 'سیستم صوتی', value: 'Dolby Surround 5.1', icon: '🎭' },
                { label: 'گارانتی', value: '۱۸ ماه طلایی', icon: '✅' }
            ],

            themesTitle: 'محبوب‌ترین ژانرها و تم‌های اتاق فرار',
            themes: [
                {
                    title: 'وحشت و دلهره (Horror / Thriller)',
                    desc: 'پرطرفدارترین ژانر در ایران. بازیکنان باید در فضایی ترسناک (مانند خانه ارواح، تیمارستان متروکه یا روستای جن‌زده) علاوه بر حل معما، بر ترس خود غلبه کنند. استفاده از اکتورهای زنده (Actor) در این ژانر بسیار رایج است.'
                },
                {
                    title: 'جنایی و کارآگاهی (Detective / Mystery)',
                    desc: 'بازیکنان در نقش کارآگاهان پلیس یا محققان خصوصی وارد صحنه جرم می‌شوند تا قاتل را پیدا کنند یا راز یک پرونده قدیمی را برملا سازند. تمرکز بر استدلال منطقی و جزئیات.'
                },
                {
                    title: 'علمی تخیلی و فضایی (Sci-Fi)',
                    desc: 'فرار از یک ایستگاه فضایی در حال انفجار، سفر در زمان یا آزمایشگاه یک دانشمند دیوانه. این ژانر نیازمند دکوراسیون مدرن و تجهیزات الکترونیکی پیشرفته است.'
                },
                {
                    title: 'ماجراجویی و تاریخی (Adventure)',
                    desc: 'سفر به مصر باستان، پیدا کردن گنج دزدان دریایی یا فرار از معبد اینکاها. فضاسازی و دکوراسیون در این ژانر حرف اول را می‌زند.'
                },
                {
                    title: 'درام و تئاتر تعاملی (Interactive Theater)',
                    desc: 'سبک جدیدی که در آن داستان و تعامل با بازیگران (اکتورها) محوریت دارد و معماها در خدمت پیشبرد روایت هستند. بازیکنان بخشی از نمایش می‌شوند.'
                },
                {
                    title: 'سرقت بزرگ (Heist)',
                    desc: 'بازیکنان نقش سارقان حرفه‌ای را بازی می‌کنند که باید به بانک، موزه یا خانه یک فرد ثروتمند نفوذ کنند و شیء ارزشمندی را بدزدند و فرار کنند.'
                }
            ],

            featuresTitle: 'تجهیزات و امکانات پیشرفته فان‌تک',
            features: [
                {
                    category: 'تجهیزات الکترونیکی و هوشمند',
                    items: [
                        'قفل‌های مگنتیک (Electromagnetic Locks) با قدرت‌های مختلف',
                        'سنسورهای لیزری، اولتراسونیک، مادون قرمز و حرکتی',
                        'تگ‌خوان‌های RFID و NFC برای معماهای جایگذاری',
                        'کیپدهای رمز دیجیتال و اثر انگشت',
                        'نمایشگرهای لمسی و پنل‌های کنترلی تعاملی',
                        'سیستم‌های نورپردازی DMX و Addressable RGB',
                        'ماژول‌های صوتی MP3 پلیر مستقل برای هر اتاق',
                        'دستگاه‌های تولید مه، باد و بو برای فضاسازی'
                    ]
                },
                {
                    category: 'مکانیسم‌های مکانیکی و دکوراتیو',
                    items: [
                        'درب‌های مخفی اتوماتیک (Secret Doors) با جک‌های پنوماتیک',
                        'کشوها و دریچه‌های پران الکتریکی',
                        'مکانیزم‌های آسانسوری و بالابر',
                        'پازل‌های چرخ‌دنده‌ای و اهرمی',
                        'آینه‌های یک‌طرفه (One-way Mirror) برای اتاق فرمان',
                        'دکوراسیون سه بعدی فایبرگلاس و پلی‌استر',
                        'نقاشی‌های دیواری بلک‌لایت (UV) و نامرئی',
                        'اکسسوری‌های صحنه واقعی و آنتیک'
                    ]
                }
            ],

            benefitsTitle: 'چرا اتاق فرار یک سرمایه‌گذاری هوشمندانه است؟',
            benefits: [
                'بازگشت سرمایه سریع (ROI) معمولاً بین ۶ تا ۱۲ ماه',
                'پتانسیل درآمدی بالا با حاشیه سود بیش از ۷۰٪',
                'قابلیت اجرا در فضاهای زیرزمینی و غیرتجاری با اجاره پایین',
                'عدم نیاز به انبارداری و خواب سرمایه (کالای فیزیکی فروخته نمی‌شود)',
                'بازاریابی ویروسی (Viral) قوی از طریق شبکه‌های اجتماعی و تجربه مشتریان',
                'امکان فروش خدمات جانبی (کافه، بردگیم، عکاسی)',
                'مدیریت آسان با تعداد پرسنل کم (۱ گیم‌مستر و ۱ یا ۲ اکتور)',
                'صنعتی رو به رشد با تقاضای فزاینده در بین نسل جوان'
            ],

            usageTitle: 'کاربردهای متنوع اتاق فرار',
            usage: [
                'مجموعه‌های تفریحی و شهربازی‌ها',
                'مراکز خرید و مال‌های بزرگ (پاخور عالی)',
                'هتل‌ها و اقامتگاه‌های بوم‌گردی',
                'کافه‌ها و رستوران‌های تم‌دار (Board Game Cafes)',
                'مراکز آموزشی و مدارس (اتاق فرار آموزشی)',
                'سازمان‌ها و شرکت‌ها (مراکز ارزیابی و توسعه منابع انسانی)',
                'مناطق توریستی و گردشگری',
                'خانه‌های قدیمی و عمارت‌های تاریخی (تغییر کاربری)'
            ],

            faqTitle: 'سوالات متداول راه‌اندازی اتاق فرار',
            faqs: [
                {
                    q: 'حداقل فضا و سرمایه برای ساخت اتاق فرار چقدر است؟',
                    a: 'برای یک بازی استاندارد با کیفیت، حداقل ۶۰ تا ۸۰ متر مربع فضا نیاز است. سرمایه مورد نیاز بسته به سطح سناریو، دکوراسیون و میزان هوشمندسازی متغیر است. ما پکیج‌های مختلفی از اقتصادی تا VIP را متناسب با بودجه شما ارائه می‌دهیم.'
                },
                {
                    q: 'آیا نیاز به مجوز خاصی دارد؟',
                    a: 'بله، برای فعالیت قانونی نیاز به اخذ مجوز از اتحادیه مربوطه (معمولاً اتحادیه سرگرمی‌های نمایشی یا اماکن ورزشی) و تاییدیه ایمنی و آتش‌نشانی دارید. فان‌تک در تمام مراحل اداری و استانداردسازی محیط به شما مشاوره می‌دهد.'
                },
                {
                    q: 'طراحی و ساخت یک پروژه چقدر زمان می‌برد؟',
                    a: 'یک پروژه کامل از مرحله ایده‌پردازی و سناریو تا تحویل کلید، معمولاً بین ۴۵ تا ۶۰ روز کاری زمان می‌برد. این زمان شامل طراحی، ساخت دکور، سیم‌کشی، نصب تجهیزات و تست‌های نهایی است.'
                },
                {
                    q: 'آیا می‌توانم بعد از مدتی سناریو را تغییر دهم؟',
                    a: 'بله، یکی از مزایای سیستم‌های ماژولار فان‌تک این است که زیرساخت الکترونیکی و کنترلی ثابت می‌ماند و شما می‌توانید با کمترین هزینه، تنها با تغییر دکور و چیدمان معماها، سناریوی جدیدی را اجرا کنید.'
                },
                {
                    q: 'آیا آموزش پرسنل و گیم‌مستری هم دارید؟',
                    a: 'بله، پس از اتمام پروژه، یک دوره آموزشی کامل برای پرسنل شما برگزار می‌شود که شامل نحوه کار با پنل مدیریت، روانشناسی برخورد با بازیکن، مدیریت بحران و نگهداری تجهیزات است.'
                },
                {
                    q: 'عمر مفید یک اتاق فرار چقدر است؟',
                    a: 'یک سناریوی خوب معمولاً بین ۲ تا ۳ سال جذابیت خود را حفظ می‌کند. پس از آن با یک بازطراحی جزئی (Re-skin) یا تغییر سناریو می‌توان دوباره مشتریان را جذب کرد. تجهیزات سخت‌افزاری ما برای کارکرد طولانی‌مدت (۵+ سال) طراحی شده‌اند.'
                }
            ],

            ctaTitle: 'اولین قدم برای ساخت دنیای هیجان‌انگیز خود را بردارید',
            ctaDesc: 'تیم متخصص فان‌تک آماده است تا از صفر تا صد مسیر راه‌اندازی پردرآمدترین اتاق فرار شهرتان را در کنار شما باشد. مشاوره اولیه ما کاملاً رایگان است.',
            contactUs: 'تماس با واحد فروش',
            getPrice: 'مشاهده کاتالوگ'
        },
        en: {
            heroTitle: 'Smart Escape Room',
            heroSubtitle: 'Design and Setup Escape Room with Advanced Electronic and Mechanical Equipment',
            heroDescription: 'FunTec | Professional Escape Room Equipment Manufacturer',
            cta: 'View Catalog',
            ctaSecondary: 'Free Consultation',

            aboutTitle: 'What is an Escape Room?',
            aboutText: `An Escape Room is a team-based interactive game where players must escape from a room or series of rooms by solving various puzzles and riddles. The game usually comes with a specific story and scenario, and players must reach the final goal within a limited time (usually 60 minutes).

Modern escape rooms use a combination of mechanical, electronic, and digital puzzles. FunTec's escape room system provides a unique and exciting experience for players using advanced technologies, smart control systems, and creative design.

Our equipment includes smart central control system, diverse electronic and mechanical puzzles, professional audio and lighting system, CCTV cameras, Persian game management software, and complete decoration and space design.`,

            whyChooseTitle: 'Benefits and Features of FunTec Escape Room System',
            whyChoose: [
                {
                    title: 'Smart Control System',
                    desc: 'Complete game control through Persian software, ability to set different scenarios and real-time monitoring'
                },
                {
                    title: 'Diverse Puzzles',
                    desc: 'Over 50 types of electronic and mechanical puzzles including smart locks, sensors, magnets and creative mechanisms'
                },
                {
                    title: 'Custom Design',
                    desc: 'Complete decoration, lighting and sound design based on your chosen theme and scenario'
                },
                {
                    title: 'Advanced Persian Software',
                    desc: 'Custom software with ability to control all elements, timer, player guidance and complete statistics'
                },
                {
                    title: 'Installation and Setup',
                    desc: 'Professional installation of all equipment, complete system testing and comprehensive staff training'
                },
                {
                    title: 'Continuous Support',
                    desc: '1-year warranty, 24/7 technical support and free new scenarios'
                }
            ],

            specsTitle: 'Equipment Specifications',
            specs: [
                { label: 'Players', value: '2-8 people', icon: '👥' },
                { label: 'Game Duration', value: '45-90 min', icon: '⏱️' },
                { label: 'Puzzles', value: '15-25 items', icon: '🧩' },
                { label: 'Difficulty', value: 'Adjustable', icon: '⚙️' },
                { label: 'Control System', value: 'Smart', icon: '🖥️' },
                { label: 'Camera', value: 'Full HD', icon: '📹' },
                { label: 'Audio & Light', value: 'Professional', icon: '🎭' },
                { label: 'Warranty', value: '1 year', icon: '✅' }
            ],

            themesTitle: 'Popular Escape Room Themes',
            themes: [
                {
                    title: 'Mystery Room',
                    desc: 'Solve a crime mystery or discover the secret of an old house with thrilling atmosphere and challenging puzzles'
                },
                {
                    title: 'Prison Break',
                    desc: 'Escape from a high-security prison using intelligence and teamwork to solve complex puzzles'
                },
                {
                    title: 'Pirate Treasure',
                    desc: 'Discover lost pirate treasure by solving coded maps and opening hidden chests'
                },
                {
                    title: 'Mad Lab',
                    desc: 'Escape from a mad scientist\'s laboratory by solving scientific and technological puzzles'
                },
                {
                    title: 'Ancient Egypt',
                    desc: 'Discover the secrets of Egyptian pyramids and open pharaoh\'s tomb by solving ancient riddles'
                },
                {
                    title: 'Spy Mission',
                    desc: 'Complete a sensitive spy mission using advanced equipment and solving complex codes'
                }
            ],

            featuresTitle: 'Features and Equipment',
            features: [
                {
                    category: 'Electronic Equipment',
                    items: [
                        'Smart electromagnetic locks',
                        'Various sensors (motion, pressure, light)',
                        'RFID and NFC Reader',
                        'Keypad and digital encryption',
                        'LED and LCD displays',
                        'Multi-channel audio system',
                        'Smart RGB lighting',
                        'HD CCTV cameras'
                    ]
                },
                {
                    category: 'Mechanical Equipment',
                    items: [
                        'Multi-stage mechanical locks',
                        'Hidden mechanisms and secret drawers',
                        'Physical puzzles and jigsaws',
                        'Weight and lever systems',
                        'Two-way mirrors',
                        'Hidden doors and secret passages',
                        'Coded boxes',
                        'Interactive decorative elements'
                    ]
                }
            ],

            benefitsTitle: 'Benefits of Launching Escape Room',
            benefits: [
                'Profitable investment with ROI 18-24 months',
                'Attract diverse customers (families, companies, students)',
                'Low staff requirement (1-2 people)',
                'Ability to launch multiple rooms with different themes',
                'High income during holidays and weekends',
                'Corporate events and team building',
                'Combination with cafe or restaurant',
                'Strong word-of-mouth advertising'
            ],

            usageTitle: 'Escape Room Applications',
            usage: [
                'Entertainment and recreation centers',
                'Shopping malls and complexes',
                'Hotels and tourist complexes',
                'Cafes and restaurants',
                'Educational centers and universities',
                'Companies (team building)',
                'Amusement parks',
                'Cultural and art centers'
            ],

            faqTitle: 'Frequently Asked Questions',
            faqs: [
                {
                    q: 'What space is needed for escape room setup?',
                    a: 'For a standard escape room, minimum 40-60 square meters is needed. Ceiling height minimum 2.6 meters. For multiple rooms, more space is required.'
                },
                {
                    q: 'What is the cost of setting up an escape room?',
                    a: 'Cost varies based on chosen theme, number of puzzles, decoration quality and equipment. Contact us for exact price and free consultation.'
                },
                {
                    q: 'Can I have my own theme and scenario?',
                    a: 'Yes, we offer custom design and you can share your desired theme and scenario with us.'
                },
                {
                    q: 'Is training provided for operating the system?',
                    a: 'Yes, complete training to staff including software operation, game management, player guidance and basic troubleshooting is provided.'
                },
                {
                    q: 'How long does setup take?',
                    a: 'After design finalization, about 30-45 working days are needed for equipment manufacturing, installation, decoration and complete setup.'
                },
                {
                    q: 'Is it possible to update and change puzzles?',
                    a: 'Yes, the system is designed so you can easily change puzzles or add new scenarios.'
                }
            ],

            ctaTitle: 'Ready to Launch Your Escape Room?',
            ctaDesc: 'Contact our experts for free consultation, visit completed projects and exact cost calculation',
            contactUs: 'Contact Us',
            getPrice: 'Get Price'
        }
    }

    const texts = content[locale] || content.fa

    return (
        <>
            {/* Schema.org Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Product",
                        "name": texts.heroTitle,
                        "description": texts.aboutText,
                        "image": ["/escaperoom_hero.webp"],
                        "brand": {
                            "@type": "Brand",
                            "name": "فان‌تک | FunTec"
                        },
                        "offers": {
                            "@type": "Offer",
                            "availability": "https://schema.org/InStock",
                            "priceCurrency": "IRR"
                        }
                    })
                }}
            />

            <div className="escape-room-page">
                {/* Hero Section */}
                <section className="er-hero" ref={el => sectionRefs.current.hero = el}>
                    <div className="er-hero-background">
                        <Image
                            src="/escaperoom_hero.webp"
                            alt={locale === 'fa' ? 'طراحی و راه‌اندازی اتاق فرار هوشمند با تجهیزات پیشرفته | فان‌تک' : 'Smart Escape Room Design and Setup with Advanced Equipment | FunTec'}
                            fill
                            priority
                            className="er-hero-image"
                            sizes="100vw"
                        />
                        <div className="er-hero-overlay" />
                    </div>
                    <div className="er-hero-content">
                        <div className="er-hero-badge">PROFESSIONAL ESCAPE ROOM</div>
                        <h1 className="er-hero-title">{texts.heroTitle}</h1>
                        <p className="er-hero-subtitle">{texts.heroSubtitle}</p>
                        <p className="er-hero-description">{texts.heroDescription}</p>
                        <div className="er-hero-actions">
                            <Link href={`${locale==='fa'?'':'/'+locale}/catalogue`} className="er-btn-primary">
                                {texts.cta}
                            </Link>
                            <button
                                onClick={() => setShowPhoneModal(true)}
                                className="er-btn-secondary"
                            >
                                {texts.ctaSecondary}
                            </button>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section className="er-about" ref={el => sectionRefs.current.about = el}>
                    <div className="container">
                        <div className="er-about-grid">
                            <div className="er-about-content">
                                <h2 className="er-section-title">{texts.aboutTitle}</h2>
                                <div className="er-about-text" dangerouslySetInnerHTML={{ __html: highlightText(texts.aboutText) }} />
                            </div>
                            <div className="er-about-image">
                                <Image
                                    src="/escaperoom_about.webp"
                                    alt={locale === 'fa' ? 'سیستم اتاق فرار هوشمند با پازل‌های الکترونیکی و مکانیکی | فان‌تک' : 'Smart Escape Room System with Electronic and Mechanical Puzzles | FunTec'}
                                    width={600}
                                    height={400}
                                    loading="lazy"
                                    className="er-about-img"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Section */}
                <section className="er-why-choose" ref={el => sectionRefs.current.why = el}>
                    <div className="container">
                        <h2 className="er-section-title center">{texts.whyChooseTitle}</h2>
                        <div className="er-features-grid">
                            {texts.whyChoose.map((item, index) => (
                                <div key={index} className="er-feature-card" style={{ '--delay': `${index * 0.1}s` }}>
                                    <div className="er-feature-number">{index + 1}</div>
                                    <h3 className="er-feature-title">{item.title}</h3>
                                    <p className="er-feature-desc">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Themes Section */}
                <section className="er-themes" ref={el => sectionRefs.current.themes = el}>
                    <div className="container">
                        <h2 className="er-section-title center">{texts.themesTitle}</h2>
                        <div className="er-themes-grid">
                            {texts.themes.map((theme, index) => (
                                <div key={index} className="er-theme-card">
                                    <div className="er-theme-icon">{index + 1}</div>
                                    <h3 className="er-theme-title">{theme.title}</h3>
                                    <p className="er-theme-desc">{theme.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Section with Images */}
                <section className="er-features-detail" ref={el => sectionRefs.current.features = el}>
                    <div className="container">
                        <h2 className="er-section-title center">{texts.featuresTitle}</h2>
                        <div className="er-features-detail-grid">
                            {texts.features.map((feature, index) => (
                                <div key={index} className="er-feature-detail-card">
                                    <div className="er-feature-detail-image">
                                        <Image
                                            src={index === 0 ? "/escaperoom_features_tech.webp" : "/escaperoom_features_mech.webp"}
                                            alt={feature.category}
                                            width={500}
                                            height={350}
                                            loading="lazy"
                                            className="er-feature-img"
                                        />
                                    </div>
                                    <div className="er-feature-detail-content">
                                        <h3 className="er-feature-detail-title">{feature.category}</h3>
                                        <ul className="er-feature-detail-list">
                                            {feature.items.map((item, idx) => (
                                                <li key={idx}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Control System Section */}
                <section className="er-control" ref={el => sectionRefs.current.control = el}>
                    <div className="container">
                        <div className="er-control-grid">
                            <div className="er-control-image">
                                <Image
                                    src="/escaperoom_control.webp"
                                    alt={locale === 'fa' ? 'سیستم کنترل هوشمند اتاق فرار' : 'Smart Escape Room Control System'}
                                    width={600}
                                    height={400}
                                    loading="lazy"
                                    className="er-control-img"
                                />
                            </div>
                            <div className="er-control-content">
                                <h2 className="er-section-title">{locale === 'fa' ? 'سیستم کنترل هوشمند' : 'Smart Control System'}</h2>
                                <p className="er-control-text">
                                    {locale === 'fa'
                                        ? 'نرم‌افزار اختصاصی فان‌تک امکان کنترل کامل تمام المان‌های بازی را فراهم می‌کند. شما می‌توانید پازل‌ها را فعال یا غیرفعال کنید، به بازیکنان راهنمایی دهید، تایمر را مدیریت کنید و تمام فعالیت‌های بازیکنان را از طریق دوربین‌ها مشاهده کنید.'
                                        : 'FunTec\'s custom software provides complete control of all game elements. You can activate or deactivate puzzles, guide players, manage timer, and monitor all player activities through cameras.'
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Specifications Section */}
                <section className="er-specs" ref={el => sectionRefs.current.specs = el}>
                    <div className="container">
                        <h2 className="er-section-title center">{texts.specsTitle}</h2>
                        <div className="er-specs-grid">
                            {texts.specs.map((spec, index) => (
                                <div key={index} className="er-spec-card">
                                    <div className="er-spec-icon">{spec.icon}</div>
                                    <div className="er-spec-title">{spec.label}</div>
                                    <div className="er-spec-value">{spec.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Lobby/Scenarios Image Section */}
                <section className="er-showcase" ref={el => sectionRefs.current.showcase = el}>
                    <div className="container">
                        <div className="er-showcase-grid">
                            <div className="er-showcase-item">
                                <Image
                                    src="/escaperoom_lobby.webp"
                                    alt={locale === 'fa' ? 'لابی و فضای پذیرش اتاق فرار' : 'Escape Room Lobby and Reception'}
                                    width={700}
                                    height={500}
                                    loading="lazy"
                                    className="er-showcase-img"
                                />
                                <div className="er-showcase-overlay">
                                    <h3>{locale === 'fa' ? 'لابی و پذیرش' : 'Lobby & Reception'}</h3>
                                </div>
                            </div>
                            <div className="er-showcase-item">
                                <Image
                                    src="/escaperoom_scenarios.webp"
                                    alt={locale === 'fa' ? 'سناریوهای مختلف اتاق فرار' : 'Various Escape Room Scenarios'}
                                    width={700}
                                    height={500}
                                    loading="lazy"
                                    className="er-showcase-img"
                                />
                                <div className="er-showcase-overlay">
                                    <h3>{locale === 'fa' ? 'سناریوهای متنوع' : 'Various Scenarios'}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="er-benefits" ref={el => sectionRefs.current.benefits = el}>
                    <div className="container">
                        <h2 className="er-section-title center">{texts.benefitsTitle}</h2>
                        <div className="er-benefits-grid">
                            {texts.benefits.map((benefit, index) => (
                                <div key={index} className="er-benefit-item">
                                    <div className="er-benefit-icon">✓</div>
                                    <p className="er-benefit-text">{benefit}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Usage Section */}
                <section className="er-usage" ref={el => sectionRefs.current.usage = el}>
                    <div className="container">
                        <h2 className="er-section-title center">{texts.usageTitle}</h2>
                        <div className="er-usage-grid">
                            {texts.usage.map((item, index) => (
                                <div key={index} className="er-usage-item">
                                    <div className="er-usage-icon">📍</div>
                                    <span className="er-usage-text">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="er-faq" ref={el => sectionRefs.current.faq = el}>
                    <div className="container">
                        <h2 className="er-section-title center">{texts.faqTitle}</h2>
                        <div className="er-faq-grid">
                            {texts.faqs.map((faq, index) => (
                                <div key={index} className="er-faq-item">
                                    <h3 className="er-faq-question">{faq.q}</h3>
                                    <p className="er-faq-answer">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA - Product Style */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative rounded-[2rem] overflow-hidden text-white shadow-2xl"
                        >
                            <div className="absolute inset-0">
                                <Image
                                    src="/escaperoom_hero.webp"
                                    alt="مشاوره رایگان خرید و طراحی اتاق فرار هوشمند - فان‌تک"
                                    fill
                                    className="object-cover opacity-30"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/95 via-violet-900/90 to-black" />
                            </div>

                            <div className="relative p-10 sm:p-16 text-center">
                                <div className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                                    <Lock className="w-10 h-10 text-white fill-current" />
                                </div>

                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                    {texts.ctaTitle}
                                </h2>

                                <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
                                    {texts.ctaDesc}
                                </p>

                                <div className="flex flex-wrap justify-center gap-3 mb-10">
                                    {['مشاوره رایگان', 'بازدید از پروژه‌ها', 'محاسبه هزینه دقیق', 'طراحی سناریو اختصاصی'].map((text, i) => (
                                        <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                                            <CheckCircle className="w-4 h-4 text-purple-300" />
                                            <span>{text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-purple-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-amber-50 transition-all hover:-translate-y-1"
                                    >
                                        <Phone className="w-6 h-6" />
                                        {texts.contactUs}
                                    </button>
                                    <Link
                                        href={`${locale==='fa'?'':'/'+locale}/catalogue`}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-purple-600 hover:bg-purple-500 rounded-2xl font-bold text-xl transition-all hover:-translate-y-1 text-white shadow-xl"
                                    >
                                        <Package className="w-6 h-6" />
                                        {texts.cta}
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>

            {/* Phone Modal */}
            <AnimatePresence>
                {isMounted && showPhoneModal && (
                    <PhoneModal
                        onClose={() => setShowPhoneModal(false)}
                        locale={locale}
                        themeColor="#a855f7"
                    />
                )}
            </AnimatePresence>
        </>
    )
}

export default EscapeRoomPage
