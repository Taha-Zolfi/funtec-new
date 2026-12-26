import { ArrowUpLeft, ArrowUpRight, Phone } from 'lucide-react'
import './DeveloperFooter.css'

const credits = {
  fa: { text: 'طراحی و توسعه توسط', name: 'طاها زلفی' },
  en: { text: 'Designed & Developed by', name: 'Taha Zolfi' },
  ar: { text: 'تصميم وتطوير', name: 'طاها زلفی' },
}

export default function DeveloperFooter({ locale = 'fa' }) {
  const { text, name } = credits[locale] || credits.fa
  const Arrow = locale === 'en' ? ArrowUpRight : ArrowUpLeft

  return (
    <div className="pp-dev-bottom-signature">
      <a
        className="pp-dev-portfolio"
        href="https://taha-zolfi.github.io/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          className="pp-dev-mark"
          viewBox="0 0 60 32"
          width="36"
          height="20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M1 3h25v6h-9v20h-7V9H1zM29 3h23v5L37.5 23H52v6H28v-5L42.5 9H29z" />
          <path d="M54 23h6v6h-6z" fill="#60ffac" />
        </svg>
        <span className="pp-dev-credit">
          {text}{' '}
          <strong>
            {name}
            <Arrow size={15} strokeWidth={2.2} aria-hidden="true" />
          </strong>
        </span>
      </a>
      <a className="pp-dev-contact-link" href="tel:09046116920" dir="ltr">
        <Phone size={14} aria-hidden="true" />
        0904 611 6920
      </a>
    </div>
  )
}
