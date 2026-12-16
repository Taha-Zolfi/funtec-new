import React from 'react';
import './DeveloperFooter.css';

const DeveloperFooter = ({ locale = 'fa' }) => {
    const isRtl = locale === 'fa' || locale === 'ar';

    // Translations
    const content = {
        fa: {
            text: 'طراحی و توسعه توسط',
            name: 'طاها زلفی'
        },
        en: {
            text: 'Designed & Developed by',
            name: 'Taha Zolfi'
        },
        ar: {
            text: 'تم التصميم والتطوير بواسطة',
            name: 'طاها زلفی'
        }
    };

    const t = content[locale] || content.fa;

    return (
        <footer className={`pp-dev-bottom-signature ${isRtl ? 'is-rtl' : 'is-ltr'}`}>
            <div className="pp-dev-container">
                <div className="pp-dev-wrapper">
                    <p className="pp-dev-signature-text">
                        {t.text}
                        <a target="_blank" rel="noopener noreferrer" className="pp-dev-name-link">
                            {t.name}
                        </a>
                    </p>
                    <span className="pp-dev-dot"></span>
                    <a href="tel:09046116920" className="pp-dev-contact-link">
                        0904 611 6920
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default DeveloperFooter;
