"use client"
import { createPortal } from 'react-dom'
import { Phone, X, Copy, CheckCircle2, MessageCircle } from 'lucide-react'
import { memo, useEffect, useState } from 'react'
import styles from './PhoneModal.module.css'

const DEFAULT_PHONE_NUMBERS = [
    { number: '09191771727', label: 'مدیر مجموعه', name: 'مهندس غفران' },
    { number: '09109101380', label: 'واحد فروش' },
    { number: '09194609590', label: 'واحد فروش' },
    { number: '09194609591', label: 'واحد فروش' },
    { number: '02133477355', label: 'خدمات پس از فروش' },
    { number: '09904772771', label: 'خدمات پس از فروش' },
]

const PhoneModal = ({ onClose, phoneNumbers, locale = 'fa', themeColor = '#ffb300' }) => {
    const [isMounted, setIsMounted] = useState(false)
    const [copiedNumber, setCopiedNumber] = useState(null)
    const [isDesktop, setIsDesktop] = useState(false)
    const className = (...items) => items.filter(Boolean).map((item) => styles[item] || item).join(' ')

    const numbers = phoneNumbers?.length > 0 ? phoneNumbers : DEFAULT_PHONE_NUMBERS

    useEffect(() => {
        setIsMounted(true)
        setIsDesktop(window.innerWidth >= 768)
        document.body.style.overflow = 'hidden'
        const handleEscape = (event) => {
            if (event.key === 'Escape') onClose?.()
        }
        window.addEventListener('keydown', handleEscape)
        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleEscape)
        }
    }, [onClose])

    const handleCopy = async (event, number) => {
        event.preventDefault()
        event.stopPropagation()
        const normalized = String(number || '').replace(/\D/g, '')
        if (!normalized) return
        try {
            await navigator.clipboard.writeText(normalized)
            setCopiedNumber(number)
            setTimeout(() => setCopiedNumber(null), 2000)
        } catch {}
    }

    if (!isMounted) return null

    const modalContent = (
        <div
            className={styles['pm-overlay']}
            style={{ '--accent': themeColor }}
            onClick={(event) => event.target === event.currentTarget && onClose?.()}
        >
            <div className={className('pm-panel', isDesktop ? 'pm-desktop' : 'pm-mobile')} dir={locale === 'fa' ? 'rtl' : 'ltr'}>


                <div className={styles['pm-accent-bar']} />

                <div className={styles['pm-head']}>
                    <div className={styles['pm-head-icon']}>
                        <Phone size={20} />
                    </div>
                    <div>
                        <div className={styles['pm-head-title']}>
                            {locale === 'fa' ? 'تماس با فان‌تک' : 'Contact FunTec'}
                        </div>
                        <div className={styles['pm-head-sub']}>
                            <span className={styles['pm-dot']} />
                            {locale === 'fa' ? 'آماده پاسخگویی' : 'Available now'}
                        </div>
                    </div>
                </div>

                <div className={styles['pm-list']}>
                    {numbers.map((phone, index) => {
                        const rawNumber = String(phone?.number || '').trim()
                        const dialNumber = rawNumber.replace(/\D/g, '')
                        if (!dialNumber) return null

                        const isCopied = copiedNumber === rawNumber
                        const label = phone.label || (locale === 'fa' ? 'تماس مستقیم' : 'Direct line')

                        return (
                            <div key={`${dialNumber}-${index}`} className={styles['pm-item']}>
                                <a href={`tel:${dialNumber}`} className={styles['pm-call']}>
                                    <div className={styles['pm-item-info']}>
                                        <span className={styles['pm-item-label']}>{label}{phone.name ? ` · ${phone.name}` : ''}</span>
                                        <span className={styles['pm-item-num']}>{rawNumber}</span>
                                    </div>
                                    <div className={styles['pm-call-btn']}>
                                        <Phone size={14} />
                                        {locale === 'fa' ? 'تماس' : 'Call'}
                                    </div>
                                </a>
                                <button
                                    type="button"
                                    className={className('pm-copy', isCopied ? 'pm-copied' : '')}
                                    onClick={(event) => handleCopy(event, rawNumber)}
                                    title={locale === 'fa' ? 'کپی' : 'Copy'}
                                >
                                    {isCopied ? <CheckCircle2 size={15} /> : <Copy size={15} />}
                                </button>
                            </div>
                        )
                    })}
                </div>

                <a
                    href="https://wa.me/989191771727"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles['pm-whatsapp']}
                >
                    <MessageCircle size={16} />
                    {locale === 'fa' ? 'پیام واتساپ' : 'WhatsApp'}
                </a>
            </div>
        </div>
    )

    return createPortal(modalContent, document.body)
}

export default memo(PhoneModal)
