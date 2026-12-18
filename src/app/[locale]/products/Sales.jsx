'use client'

import { useRef, useState } from 'react'
import { Phone, Check, Copy, MessageCircle, X } from 'lucide-react'
import s from './products.module.css'
import { labels } from './copy'

const lines = [
  ['manager', '0919 177 1727'],
  ['seller', '0910 910 1380'],
  ['seller', '0919 460 9590'],
  ['seller', '0919 460 9591'],
  ['support', '021 3347 7355'],
  ['support', '0990 477 2771'],
]

export default function Sales({ locale }) {
  const t = labels[locale]
  const dialog = useRef(null)
  const [copied, mark] = useState('')
  async function copy(number) {
    try {
      await navigator.clipboard.writeText(number)
      mark(number)
    } catch {
      mark('')
    }
  }
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={s.sales}
        onClick={() => {
          mark('')
          dialog.current.showModal()
        }}
      >
        <Phone size={18} />
        {t.sales}
      </button>
      <noscript>
        <a className={s.sales} href="tel:+989191771727">
          {t.sales}
        </a>
      </noscript>
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label={t.sales}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div>
          <div className={s.dialogTop}>
            <h2>{t.sales}</h2>
            <button aria-label={t.close} onClick={() => dialog.current.close()}>
              <X size={22} />
            </button>
          </div>
          {lines.map(([label, formatted]) => {
            const number = formatted.replaceAll(' ', '')
            return (
              <div className={s.line} key={number}>
                <a href={'tel:+98' + number.slice(1)}>
                  <Phone size={17} />
                  {t[label]}
                  <bdi dir="ltr">{formatted}</bdi>
                </a>
                <button
                  type="button"
                  aria-label={(copied === number ? t.copied : t.copy) + ' ' + number}
                  onClick={() => copy(number)}
                >
                  {copied === number ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            )
          })}
          <a
            className={s.whatsapp}
            href="https://wa.me/989191771727"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={19} />
            {t.wa}
          </a>
        </div>
      </dialog>
    </>
  )
}
