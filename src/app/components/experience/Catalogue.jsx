'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { categories, filterCatalogue, mergeCatalogue } from '@/lib/catalogue';
import { getCopy } from '@/lib/experienceCopy';
import { getUrl } from '@/lib/utils';
import Image from '@/app/components/AssetImage';
import { AttractionArt } from './AttractionArt';
export function ExperienceCard({item,locale}) {
 const t=getCopy(locale);
 return <Link className="ft-product" href={getUrl(locale,`/products/${item.slug}`)} style={{'--product-accent':item.color}}>
  <div className="ft-product-image"><span className="ft-product-category">{categories[item.category]?.[locale] || categories.active[locale]}</span>{item.images?.[0]?<Image src={item.images[0]} alt={item.name} fill sizes="(max-width: 540px) 46vw, (max-width: 800px) 45vw, 380px" style={{objectFit:'contain',padding:24}}/>:<AttractionArt type={item.art} color={item.color}/>}<span className="ft-product-arrow"><ArrowUpRight size={21}/></span></div>
  <div className="ft-product-content"><h3>{item.name}</h3><p>{item.short_description}</p><span className="ft-product-cta">{t.details}<ArrowUpRight size={15}/></span></div>
 </Link>;
}
export default function Catalogue({locale='fa',products=[]}) {
 const [query,setQuery]=useState(''),[category,setCategory]=useState('all'),t=getCopy(locale);
 const items=useMemo(()=>mergeCatalogue(products,locale),[products,locale]);
 const filtered=useMemo(()=>filterCatalogue(items,query,category),[items,query,category]);
 return <div className="ft-catalogue"><div className="ft-catalogue-tools"><div className="ft-tabs" role="group" aria-label={t.collection}>{Object.entries(categories).map(([key,names])=><button key={key} type="button" aria-pressed={category===key} onClick={()=>setCategory(key)}>{names[locale] || names.fa}</button>)}</div><div className="ft-search"><Search size={18}/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search} aria-label={t.search}/>{query&&<button type="button" aria-label={t.reset} onClick={()=>setQuery('')}><X size={17}/></button>}</div></div>
  <p className="ft-result-count" role="status">{new Intl.NumberFormat(locale).format(filtered.length)} {t.count}</p>
  {filtered.length?<div className="ft-product-grid">{filtered.map(item=><ExperienceCard key={item.slug} item={item} locale={locale}/>)}</div>:<div className="ft-empty"><Search size={36}/><h2>{t.empty}</h2><button className="ft-button ft-button-outline" onClick={()=>{setQuery('');setCategory('all');}}>{t.reset}</button></div>}
 </div>;
}
