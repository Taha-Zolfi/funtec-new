'use client';

import { getUrl } from '@/lib/utils'
import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, X, Share2 } from 'lucide-react';
import Link from 'next/link';
import './Catalogue.css';

// Helper to convert digits to Persian
const toPersianDigits = (str) => {
    const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(str).replace(/\d/g, (d) => map[Number(d)]);
};

export default function CatalogueClient({ products = [], locale }) {
    const [active, setActive] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(products[0] || null);
    const [toastMsg, setToastMsg] = useState('');

    const deckRef = useRef(null);

    // Set accent color globally (document root) when active product changes
    useEffect(() => {
        if (!products[active]) return;
        const color = products[active].extra?.color || '#ff0040';
        document.documentElement.style.setProperty('--accent', color);
    }, [active, products]);

    // Spotlight effect - Optimized with requestAnimationFrame
    useEffect(() => {
        if (window.innerWidth < 768) return;

        let rafId;
        const handleMouseMove = (e) => {
            rafId = requestAnimationFrame(() => {
                const x = (e.clientX / window.innerWidth) * 100;
                const y = (e.clientY / window.innerHeight) * 100;
                document.documentElement.style.setProperty('--mx', `${x}%`);
                document.documentElement.style.setProperty('--my', `${y}%`);
            });
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, []);

    // Intersection Observer for active slide
    useEffect(() => {
        if (!deckRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((ent) => {
                    if (ent.isIntersecting) {
                        ent.target.classList.add('is-active');
                        const index = Number(ent.target.dataset.index);
                        if (!isNaN(index)) setActive(index);
                    } else {
                        ent.target.classList.remove('is-active');
                    }
                });
            },
            { threshold: 0.55 }
        );

        const slides = deckRef.current.querySelectorAll('.slide');
        slides.forEach((s) => observer.observe(s));

        return () => observer.disconnect();
    }, [products]);

    const openModal = (p) => {
        setSelectedProduct(p);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
    };

    const showToast = (msg) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(''), 2000);
    };

    const scrollToIndex = (index) => {
        if (!deckRef.current) return;
        const slides = deckRef.current.querySelectorAll('.slide');
        if (!slides[index]) return;

        if (window.innerWidth >= 768) {
            // Desktop
            const w = deckRef.current.clientWidth;
            deckRef.current.scrollTo({
                left: index * w,
                behavior: 'smooth'
            });
        } else {
            // Mobile
            const top = slides[index].offsetTop;
            deckRef.current.scrollTo({
                top: top,
                behavior: 'smooth'
            });
        }
    };

    const goNext = () => scrollToIndex(Math.min(products.length - 1, active + 1));
    const goPrev = () => scrollToIndex(Math.max(0, active - 1));

    if (!products || products.length === 0) return null;

    return (
        <div className="catalogue-body select-none relative h-[100dvh] md:h-screen w-full">
            {/* Background Layers */}
            <div className="bg-wrap">
                <div className="bg-aurora"></div>
                <div className="bg-grid"></div>
                <div className="bg-vignette"></div>
                <div className="bg-noise"></div>
            </div>
            <div className="spotlight hidden md:block"></div>

            {/* Header */}
            <header className="absolute top-0 inset-x-0 z-40 pointer-events-none">
                <div className="px-5 md:px-14 lg:px-20 pt-5">
                    <div className="flex items-center justify-between gap-3 pointer-events-auto">
                        {/* BRANDING SECTION */}
                        {/* BRANDING SECTION */}
                        <Link href={getUrl(locale, '/')} className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                            {/* Dynamic Logo Container */}
                            <div
                                className="w-12 h-12 relative flex items-center justify-center transition-transform hover:scale-105"
                            >
                                {/* 
                   We use masking to make the SVG take the dynamic --accent color.
                   If mask doesn't work well across all browsers without prefix, 
                   we stick to standard + webkit.
                */}
                                <div
                                    className="absolute inset-0 bg-[var(--accent)] transition-colors duration-500"
                                    style={{
                                        maskImage: 'url(/logo.svg)',
                                        maskSize: 'contain',
                                        maskRepeat: 'no-repeat',
                                        maskPosition: 'center',
                                        WebkitMaskImage: 'url(/logo.svg)',
                                        WebkitMaskSize: 'contain',
                                        WebkitMaskRepeat: 'no-repeat',
                                        WebkitMaskPosition: 'center'
                                    }}
                                />
                            </div>

                            <div className="leading-tight">
                                <div className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                                    <span>FUNTEC</span>
                                </div>
                                <div className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-white/60">CATALOG • 2026</div>
                            </div>
                        </Link>

                    </div>
                </div>
            </header>

            {/* Deck */}
            <main className="h-full relative z-10">
                <div
                    id="deck"
                    ref={deckRef}
                    className="h-full w-full overflow-auto no-scrollbar flex flex-col md:flex-row"
                >
                    {products.map((p, idx) => (
                        <section
                            key={p.id || idx}
                            data-index={idx}
                            className="slide w-full h-[100dvh] md:h-screen md:min-w-full flex flex-col md:flex-row-reverse relative shrink-0"
                        >
                            {/* Image Panel (Mobile: Top / Desktop: Right) */}
                            <div className="relative md:w-[52%] flex-none md:flex-1 h-[44dvh] md:h-auto">
                                <div className="absolute inset-0">
                                    <div className="img-shell" style={{ '--pcolor': p.extra?.color || '#fff' }}>
                                        <div className="img-border"></div>
                                        <div className="img-clip">
                                            {p.image ? (
                                                <img
                                                    src={p.image}
                                                    alt={p.name}
                                                    className="absolute inset-0 w-full h-full object-cover"
                                                    draggable="false"
                                                    loading={idx === 0 ? 'eager' : 'lazy'}
                                                />
                                            ) : (
                                                <div className="absolute inset-0 grid place-items-center bg-white/5">
                                                    <span className="text-white/20">No Image</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0" style={{ background: `radial-gradient(900px 520px at 80% 15%, color-mix(in oklab, ${p.extra?.color || '#fff'} 18%, transparent), transparent 55%)` }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content Panel (Mobile: Bottom / Desktop: Left) */}
                            <div className="relative md:w-[48%] flex-1 flex flex-col justify-end md:justify-center px-5 md:px-14 lg:px-20 pt-6 md:pt-28 pb-28 md:pb-16">
                                <div className="reveal">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className="w-2.5 h-2.5 rounded-full"
                                            style={{ background: p.extra?.color, boxShadow: `0 0 18px ${p.extra?.color}` }}
                                        ></span>
                                        <div className="text-xs font-mono tracking-[0.4em] text-white/55">COLLECTION 2026</div>
                                        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15"></div>
                                        <div className="text-xs font-mono text-white/55">
                                            {toPersianDigits(String(idx + 1).padStart(2, '0'))}
                                        </div>
                                    </div>

                                    <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-white">
                                        {p.name}
                                    </h2>

                                    <p className="mt-4 text-sm md:text-base text-white/70 leading-7 max-w-2xl clamp-3">
                                        {p.description || p.short_description}
                                    </p>
                                </div>

                                {/* Specs Chips */}
                                <div className="reveal mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-2xl transition-delay-[120ms]">
                                    {(p.extra?.specs || []).slice(0, 3).map((spec, i) => {
                                        const [k, v] = spec.split(':');
                                        return (
                                            <div key={i} className="rounded-2xl bg-white/5 border border-white/10 px-3 py-2">
                                                <div className="text-[10px] text-white/50">{k}</div>
                                                <div className="text-xs font-mono font-bold tracking-wide text-white/85">{v}</div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Buttons */}
                                <div className="reveal mt-7 flex flex-row gap-3 max-w-2xl transition-delay-[220ms]">
                                    <Link href={getUrl(locale, `/products/${p.slug || p.id}`)} className="flex-1">
                                        <button
                                            className="w-full rounded-2xl px-4 sm:px-5 py-3 font-bold text-black transition active:scale-[.99] hover:brightness-110"
                                            style={{ background: p.extra?.color, boxShadow: `0 18px 55px -25px ${p.extra?.color}` }}
                                        >
                                            <span className="sm:hidden">جزئیات</span>
                                            <span className="hidden sm:inline">جزئیات و مشخصات</span>
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => {
                                            window.location.href = getUrl(locale, '/contact');
                                        }}
                                        className="flex-1 rounded-2xl px-4 sm:px-5 py-3 font-semibold bg-white/5 border border-white/10 hover:bg-white/10 transition text-white"
                                    >
                                        <span className="sm:hidden">ارتباط</span>
                                        <span className="hidden sm:inline">ارتباط با ما</span>
                                    </button>
                                </div>
                            </div>
                        </section>
                    ))}
                </div>

                {/* Desktop Nav Buttons */}
                <div className="hidden md:block absolute inset-x-0 bottom-8 z-40 pointer-events-none">
                    <div className="px-5 md:px-14 lg:px-20">
                        <div className="flex items-center justify-end gap-3 pointer-events-auto" style={{ direction: 'ltr' }}>
                            <button
                                onClick={goNext}
                                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition grid place-items-center text-white"
                                title="Previous"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={goPrev}
                                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition grid place-items-center text-white"
                                title="Next"
                            >
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Desktop Dots */}
                <div className="hidden md:flex absolute top-1/2 right-5 -translate-y-1/2 z-40 pointer-events-auto">
                    <div className="flex flex-col items-center gap-2">
                        {products.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToIndex(i)}
                                className="dot"
                                style={{
                                    background: i === active ? (products[active].extra?.color) : 'transparent',
                                    borderColor: i === active ? 'transparent' : 'rgba(255,255,255,.25)',
                                    boxShadow: i === active ? `0 0 18px ${products[active].extra?.color}` : 'none'
                                }}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Mobile Dots */}
                <div className="md:hidden absolute bottom-3 inset-x-0 z-30 pb-[env(safe-area-inset-bottom)] pointer-events-none">
                    <div className="mx-auto max-w-md px-4 pointer-events-auto flex items-center justify-center gap-2.5">
                        {products.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToIndex(i)}
                                className="dot"
                                style={{
                                    background: i === active ? (products[active].extra?.color) : 'transparent',
                                    borderColor: i === active ? 'transparent' : 'rgba(255,255,255,.25)',
                                    boxShadow: i === active ? `0 0 18px ${products[active].extra?.color}` : 'none'
                                }}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </main>

            {/* Modal */}
            {modalOpen && selectedProduct && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeModal}></div>
                    <div
                        className="relative w-full max-w-4xl rounded-3xl bg-black/55 border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl modal-enter-active"
                        style={{ animation: 'modalEnter 0.3s ease-out' }}
                    >
                        {/* Modal Header/Top */}
                        <div className="relative">
                            <div
                                className="absolute inset-0"
                                style={{ background: `radial-gradient(900px 320px at 70% 10%, color-mix(in oklab, ${selectedProduct.extra?.color || '#fff'} 22%, transparent), transparent 60%)` }}
                            ></div>
                            <div className="relative p-5 md:p-7 flex items-start justify-between gap-4 border-b border-white/10">
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span
                                            className="w-2.5 h-2.5 rounded-full"
                                            style={{ background: selectedProduct.extra?.color, boxShadow: `0 0 18px ${selectedProduct.extra?.color}` }}></span>
                                        <div className="text-xs font-mono tracking-[0.35em] text-white/60">COLLECTION 2026</div>
                                    </div>
                                    <h3 className="mt-2 text-2xl md:text-4xl font-black tracking-tight text-white">{selectedProduct.name}</h3>
                                    <p className="mt-2 text-sm md:text-base text-white/70 leading-7 line-clamp-2 md:line-clamp-none">
                                        {selectedProduct.short_description}
                                    </p>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="shrink-0 w-11 h-11 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition grid place-items-center text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="grid md:grid-cols-2">
                            <div className="relative min-h-[260px] md:min-h-[420px] bg-white/5">
                                {selectedProduct.image ? (
                                    <img src={selectedProduct.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                                ) : (
                                    <div className="absolute inset-0 grid place-items-center"><span className="text-white/20">No Image</span></div>
                                )}
                                <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,.70), rgba(0,0,0,.10))' }}></div>
                                <div className="absolute bottom-4 right-4 left-4 flex items-center justify-end">
                                    <div className="hidden md:block w-1.5 h-20 rounded-full laser" style={{ '--accent': selectedProduct.extra?.color }}></div>
                                </div>
                            </div>

                            <div className="p-5 md:p-7">
                                <div className="flex items-center justify-between">
                                    <div className="text-xs text-white/60">مشخصات فنی</div>
                                    <div className="text-xs font-mono text-[var(--accent)]">LIVE SPECS</div>
                                </div>
                                <div className="mt-3 space-y-2">
                                    {(selectedProduct.extra?.specs || []).map((s, i) => {
                                        const [k, v] = s.split(':');
                                        return (
                                            <div key={i} className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 flex items-center justify-between gap-4">
                                                <div className="text-sm text-white/70">{k}</div>
                                                <div className="text-sm font-mono font-bold tracking-wide" style={{ color: selectedProduct.extra?.color }}>{v}</div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                                    <button
                                        onClick={() => {
                                            showToast('درخواست ثبت شد');
                                            closeModal();
                                        }}
                                        className="flex-1 rounded-2xl px-5 py-3 font-bold text-black transition active:scale-[.99] hover:brightness-110"
                                        style={{ background: selectedProduct.extra?.color, boxShadow: `0 18px 55px -25px ${selectedProduct.extra?.color}` }}
                                    >
                                        ثبت سفارش
                                    </button>
                                    <button
                                        onClick={() => {
                                            showToast('لینک کپی شد (شبیه‌سازی)');
                                        }}
                                        className="flex-1 rounded-2xl px-5 py-3 font-semibold bg-white/5 border border-white/10 hover:bg-white/10 transition text-white flex items-center justify-center gap-2"
                                    >
                                        <Share2 className="w-4 h-4" />
                                        <span>کپی لینک</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            <div
                className={`fixed bottom-6 right-6 z-[70] transition-all duration-300 transform ${toastMsg ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`}
            >
                <div className="rounded-2xl bg-black/80 border border-white/10 backdrop-blur-md px-6 py-4 text-sm text-white shadow-xl flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    {toastMsg}
                </div>
            </div>
        </div>
    );
}
