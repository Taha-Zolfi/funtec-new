'use client';

import { getUrl } from '@/lib/utils'
import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import './Login.css';

const translations = {
    fa: {
        back: 'بازگشت',
        step1Title: 'ورود به حساب کاربری',
        step1Subtitle: 'شماره تلفن خود را وارد کنید تا کد تایید برایتان ارسال شود.',
        phoneLabel: 'شماره تلفن همراه',
        phonePlaceholder: '09123456789',
        requestCode: 'ارسال کد تایید',
        sending: 'در حال ارسال...',
        step2Title: 'تایید کد',
        step2Subtitle: 'کد ۴ رقمی ارسال شده به شماره شما را وارد کنید.',
        codeLabel: 'کد تایید',
        verifyCode: 'تایید و ورود',
        verifying: 'در حال بررسی...',
        codeSentMessage: 'پیامک حاوی کد تایید برای شما ارسال شد.',
    },
};

export default function LoginPage() {
    const router = useRouter();
    const params = useParams();

    const [step, setStep] = useState(1);
    const [locale, setLocale] = useState('fa');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [validationStatus, setValidationStatus] = useState('idle');

    const inputRefs = useRef([]);
    const cardRef = useRef(null);

    // ... (تمام useEffect های دیگر بدون تغییر باقی می‌مانند)
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const serverError = urlParams.get('error_reason');
        if (serverError) {
            setError(`خطای تایید هویت از سرور: ${serverError}`);
            const newUrl = window.location.pathname;
            window.history.replaceState({}, document.title, newUrl);
        }
    }, []);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!cardRef.current) return;
            const rect = cardRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            cardRef.current.style.setProperty('--mouse-x', `${x}px`);
            cardRef.current.style.setProperty('--mouse-y', `${y}px`);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useEffect(() => {
        const pLocale = Array.isArray(params.locale) ? params.locale[0] : params.locale;
        if (pLocale && ['fa', 'en', 'ar'].includes(pLocale)) {
            setLocale(pLocale);
        }
    }, [params.locale]);

    useEffect(() => {
        if (step === 2) {
            inputRefs.current[0]?.focus();
        }
    }, [step]);

    const t = translations[locale] || translations.fa;

    const requestCode = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/auth/request-code', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'درخواست با خطا مواجه شد.');
            setStep(2);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleOtpChange = (e, index) => {
        const value = e.target.value;
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);
        setError(null);
        setValidationStatus('idle');
        if (value && index < 3) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').slice(0, 4);
        if (/^\d{4}$/.test(pasteData)) {
            const newOtp = pasteData.split('');
            setOtp(newOtp);
            inputRefs.current[3].focus();
        }
    };

    // ========== ۱. اصلاح کلیدی useEffect ==========
    // این افکت حالا فقط به `otp` و `loading` وابسته است.
    useEffect(() => {
        const code = otp.join('');
        // شرط `!loading` مثل یک قفل عمل می‌کند و جلوی اجرای چندباره را می‌گیرد.
        if (code.length === 4 && !loading) {
            verifyCode(code);
        }
    }, [otp, loading]); // <<== وابستگی‌ها اصلاح شد

    // ========== ۲. اصلاح کلیدی تابع verifyCode ==========
    // مدیریت `loading` حالا دقیق‌تر انجام می‌شود.
    const verifyCode = async (code) => {
        setLoading(true); // قفل فعال شد
        setError(null);
        setValidationStatus('validating');
        try {
            const res = await fetch('/api/auth/verify-code', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone, code }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'تایید کد با خطا مواجه شد.');

setValidationStatus('valid');
            setTimeout(() => {
                window.location.href = getUrl(locale, `/products`);
            }, 800);
            // در حالت موفقیت، دیگر loading را false نمی‌کنیم چون صفحه در حال ترک شدن است.

        } catch (err) {
            setError(err.message);
            setValidationStatus('invalid'); // <<== انیمیشن قرمز شدن فعال می‌شود
            setLoading(false); // <<== فقط در صورت خطا، قفل را باز می‌کنیم
            setTimeout(() => {
                setOtp(['', '', '', '']);
                inputRefs.current[0].focus();
                setValidationStatus('idle');
            }, 1500);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length === 4) {
            verifyCode(code);
        }
    };

    return (
        // ... بقیه JSX شما بدون هیچ تغییری دقیقاً همان کد قبلی است ...
        <div className={`login-page-wrapper lang-${locale}`}>
            <div className="login-container">
                <div className="login-card" ref={cardRef}>
                    <div className="card-aurora"></div>
                    <a href={getUrl(locale, '/')} className="back-button" aria-label={t.back}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    </a>
                    <div className="step-indicator">
                        <div className={`step-dot ${step >= 1 ? 'active' : ''}`}></div>
                        <div className={`step-dot ${step >= 2 ? 'active' : ''}`}></div>
                    </div>
                    <div className="login-header">
                        <h1 className="login-title">
                            {step === 1 ? t.step1Title : t.step2Title}
                        </h1>
                        <p className="login-subtitle">
                            {step === 1 ? t.step1Subtitle : t.step2Subtitle}
                        </p>
                    </div>

                    {step === 1 && (
                        <form onSubmit={requestCode} className="login-form">
                            <div className="form-group">
                                <label htmlFor="phone" className="form-label">{t.phoneLabel}</label>
                                <input
                                    id="phone"
                                    type="tel"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    placeholder={t.phonePlaceholder}
                                    className="form-input"
                                    required
                                    dir="ltr"
                                />
                            </div>
                            {error && <div className="error-message">{error}</div>}
                            <button
                                type="submit"
                                disabled={loading}
                                className={`login-button ${loading ? 'loading' : ''}`}
                            >
                                {loading ? t.sending : t.requestCode}
                            </button>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleFormSubmit} className="login-form">
                            <div className="form-group">
                                <label htmlFor="otp-0" className="form-label">{t.codeLabel}</label>
                                <div
                                    className={`otp-container ${validationStatus}`}
                                    dir="ltr"
                                    onPaste={handlePaste}
                                >
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            id={`otp-${index}`}
                                            ref={el => inputRefs.current[index] = el}
                                            type="tel"
                                            inputMode="numeric"
                                            value={digit}
                                            onChange={(e) => handleOtpChange(e, index)}
                                            onKeyDown={(e) => handleKeyDown(e, index)}
                                            maxLength="1"
                                            className="otp-input"
                                            disabled={loading}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="info-message">{t.codeSentMessage}</div>
                            {error && <div className="error-message">{error}</div>}
                            <button
                                type="submit"
                                disabled={loading || otp.join('').length < 4}
                                className={`login-button ${loading ? 'loading' : ''}`}
                            >
                                {loading ? t.verifying : t.verifyCode}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
