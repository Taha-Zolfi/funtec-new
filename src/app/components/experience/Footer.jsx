import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getCopy } from '@/lib/experienceCopy';
import { getUrl } from '@/lib/utils';
export default function Footer({locale='fa'}) {
 const t=getCopy(locale);
 return <footer className="ft-footer" dir={locale==='en'?'ltr':'rtl'}><div className="ft-wrap">
  <div className="ft-footer-top"><div><Link className="ft-brand" href={getUrl(locale,'/')}><span dir="ltr">fun<span>tec</span><i>®</i></span></Link><p>{t.footer}</p></div><nav aria-label={t.footerLinks}>{['/products','/about','/news','/contact'].map((href,i)=><Link key={href} href={getUrl(locale,href)}>{t.nav[i]}</Link>)}</nav><a className="ft-footer-phone" href="tel:+989191771727"><span dir="ltr">+98 919 177 1727</span><ArrowUpRight size={22}/></a></div>
  <div className="ft-footer-bottom"><span>© {new Date().getFullYear()} {t.copyright}</span><div><a href="https://instagram.com/Funtec.co" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://t.me/funtec_co" target="_blank" rel="noopener noreferrer">Telegram ↗</a></div><span className="ft-credit">Design & development · Taha Zolfi</span></div>
 </div></footer>;
}
