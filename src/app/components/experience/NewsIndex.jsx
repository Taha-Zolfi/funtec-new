'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Search,ArrowUpRight,Compass,Sparkles,Wrench} from 'lucide-react';
import {getCopy} from '@/lib/experienceCopy';
import {getUrl} from '@/lib/utils';
export default function NewsIndex({locale='fa',news=[]}){
 const searchLabel={fa:'جست‌وجوی مطالب',en:'Search the journal',ar:'ابحث في المجلة'}[locale], emptyLabel={fa:'مطلبی پیدا نشد.',en:'No stories found.',ar:'لم يتم العثور على مقالات.'}[locale];
 const t=getCopy(locale),[query,setQuery]=useState(''),icons=[Compass,Sparkles,Wrench];
 const filtered=news.filter(item=>`${item.title} ${item.excerpt}`.toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));
 return <><div className="ft-catalogue-tools"><span className="ft-result-count" role="status">{new Intl.NumberFormat(locale).format(filtered.length)} {t.nav[2]}</span><div className="ft-search"><Search size={18}/><input type="search" aria-label={searchLabel} placeholder={searchLabel} value={query} onChange={e=>setQuery(e.target.value)}/></div></div><div className="ft-journal-grid ft-journal-index">{filtered.map((item,i)=>{const Icon=icons[i%3];return <Link className="ft-journal-card" href={getUrl(locale,`/news/${item.slug}`)} key={item.slug}><div className={`ft-journal-art ft-journal-art-${i%3}`}><span>FUNTEC / FIELD NOTES</span><Icon size={75} strokeWidth={.8}/><ArrowUpRight size={23}/></div><h2>{item.title}</h2><p>{item.excerpt}</p><span className="ft-text-link">{t.read}<ArrowUpRight size={16}/></span></Link>;})}</div>{!filtered.length&&<div className="ft-empty"><h2>{emptyLabel}</h2><button className="ft-button ft-button-outline" onClick={()=>setQuery('')}>{t.reset}</button></div>}</>;
}
