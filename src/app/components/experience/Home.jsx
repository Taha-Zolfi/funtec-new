import Link from 'next/link';
import { ArrowUpRight, ArrowDown, Compass, Wrench, LifeBuoy, Sparkles } from 'lucide-react';
import Navbar2 from '@/app/[locale]/home2/Navbar2';
import { getCopy } from '@/lib/experienceCopy';
import { getCatalogue, mergeCatalogue } from '@/lib/catalogue';
import { getUrl } from '@/lib/utils';
import { ArcadeWorld, AttractionArt } from './AttractionArt';
import { ExperienceCard } from './Catalogue';
import ProjectPlanner from './ProjectPlanner';
import './experience.css';
export default function Home({locale='fa',news=[],products=[]}) {
 const t=getCopy(locale),items=mergeCatalogue(products,locale),icons=[Compass,Wrench,LifeBuoy];
 return <div className="ft-experience" dir={locale==='en'?'ltr':'rtl'}><Navbar2 locale={locale}/><main id="main-content">
  <section className="ft-hero ft-wrap"><div className="ft-hero-copy"><p className="ft-eyebrow"><span className="ft-status-dot"/>{t.eyebrow}</p><h1>{t.title}<br/><span>{t.emphasis}</span></h1><p className="ft-hero-intro">{t.intro}</p><div className="ft-hero-actions"><Link href={getUrl(locale,'/products')} className="ft-button">{t.explore}<ArrowUpRight size={19}/></Link><a href="#project" className="ft-text-link">{t.plan}<span>↗</span></a></div><div className="ft-hero-signoff"><span className="ft-tiny-cross">✳</span><span>{t.scroll}</span><ArrowDown size={14}/></div></div>
   <div className="ft-hero-art"><div className="ft-art-orbit ft-art-orbit-one"/><div className="ft-art-orbit ft-art-orbit-two"/><div className="ft-art-label"><span className="ft-status-dot"/>FUN, BY DESIGN<span>01 — ∞</span></div><ArcadeWorld/><span className="ft-art-caption">FUNTEC PLAY SYSTEMS <span>EST. 2011</span></span></div>
  </section>
  <div className="ft-trust"><div className="ft-wrap">{t.trust.map((text,i)=>{const Icon=icons[i];return <div key={text}><Icon size={22} strokeWidth={1.5}/><span>{text}</span></div>;})}</div></div>
  <section className="ft-section ft-wrap" aria-labelledby="collection-heading"><div className="ft-section-heading"><div><p className="ft-eyebrow">{t.collection}</p><h2 id="collection-heading">{t.collectionTitle}</h2></div><p>{t.collectionText}</p></div><div className="ft-product-grid">{items.slice(0,6).map(item=><ExperienceCard key={item.slug} item={item} locale={locale}/>)}</div><div className="ft-centered"><Link className="ft-button ft-button-outline" href={getUrl(locale,'/products')}>{t.all}<ArrowUpRight size={18}/></Link></div></section>
  <section className="ft-feature"><div className="ft-wrap ft-feature-inner"><div className="ft-feature-art"><span className="ft-feature-code">LASER TAG / TEAM PLAY</span><AttractionArt type="tag" color="#7fafff"/><span className="ft-feature-sticker">PLAY<br/>TOGETHER.</span></div><div className="ft-feature-copy"><p className="ft-eyebrow">{t.featureLabel}</p><h2>{t.featureTitle}</h2><p>{t.featureText}</p><Link className="ft-button" href={getUrl(locale,'/products/لیزر-تگ')}>{t.featureCta}<ArrowUpRight size={18}/></Link></div></div></section>
  <section className="ft-section ft-wrap ft-approach"><div><p className="ft-eyebrow">{t.approach}</p><h2>{t.approachTitle}</h2><p className="ft-section-intro">{t.approachText}</p><Link href={getUrl(locale,'/about')} className="ft-text-link">{t.nav[1]}<ArrowUpRight size={18}/></Link></div><ol>{t.steps.map(([title,text],i)=><li key={title}><span className="ft-step-number">0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></section>
  <div className="ft-wrap ft-section"><ProjectPlanner locale={locale}/></div>
  {news.length>0&&<section className="ft-wrap ft-section ft-journal"><div className="ft-section-heading"><div><p className="ft-eyebrow">{t.journal}</p><h2>{t.journalTitle}</h2></div><Link href={getUrl(locale,'/news')} className="ft-text-link">{t.journalCta}<ArrowUpRight size={18}/></Link></div><div className="ft-journal-grid">{news.slice(0,3).map((item,i)=><Link href={getUrl(locale,`/news/${item.slug}`)} key={item.slug} className="ft-journal-card"><div className={`ft-journal-art ft-journal-art-${i}`}><span>FIELD NOTES / 0{i+1}</span>{i===0?<Sparkles size={70} strokeWidth={.7}/>:i===1?<Compass size={70} strokeWidth={.7}/>:<Wrench size={70} strokeWidth={.7}/>}<ArrowUpRight size={22}/></div><h3>{item.title}</h3><p>{item.excerpt}</p><span className="ft-text-link">{t.read}<ArrowUpRight size={16}/></span></Link>)}</div></section>}
  <section className="ft-wrap ft-section ft-faq"><h2>{t.faqTitle}</h2><div>{t.faqs.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
  <section className="ft-final-cta"><div className="ft-wrap"><span className="ft-cta-spark" aria-hidden="true">✳</span><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p><Link href={getUrl(locale,'/contact')} className="ft-button ft-button-dark">{t.start}<ArrowUpRight size={20}/></Link></div></section>
 </main></div>;
}
