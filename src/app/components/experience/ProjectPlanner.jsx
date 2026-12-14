'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Check, Copy, Phone } from 'lucide-react';
import { getCopy } from '@/lib/experienceCopy';
import { getCatalogue } from '@/lib/catalogue';
import { getUrl } from '@/lib/utils';
const KEY='funtec-project-brief-v1';
const digits=value=>value.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
export default function ProjectPlanner({locale='fa',contact=false}) {
 const t=getCopy(locale),router=useRouter(),items=getCatalogue(locale);
 const [product,setProduct]=useState(''),[area,setArea]=useState(''),[city,setCity]=useState(''),[error,setError]=useState(''),[copied,setCopied]=useState('');
 useEffect(()=>{try{const saved=JSON.parse(sessionStorage.getItem(KEY));if(saved){setProduct(typeof saved.product==='string'?saved.product:'');setArea(typeof saved.area==='string'?saved.area:'');setCity(typeof saved.city==='string'?saved.city:'');}}catch{}},[]);
 const chosen=items.find(item=>item.slug===product)?.name || t.any;
 const brief=[`Funtec — ${t.summary}`,`${t.type}: ${chosen}`,area?`${t.area}: ${area}`:'',city.trim()?`${t.city}: ${city.trim()}`:''].filter(Boolean).join('\n');
 function save(){try{sessionStorage.setItem(KEY,JSON.stringify({product,area,city}));}catch{}}
 function submit(event){event.preventDefault();const number=Number(digits(area));if(area&&(!Number.isFinite(number)||number<1||number>100000)){setError(t.required);return;}setError('');save();if(contact){window.location.href='tel:+989191771727';}else router.push(`${getUrl(locale,'/contact')}#project`);}
 async function copy(){try{await navigator.clipboard.writeText(brief);setCopied(t.copied);}catch{setCopied(t.fallbackCopy);}}
 return <section className="ft-planner" id="project" aria-labelledby="planner-heading"><div className="ft-planner-intro"><p className="ft-eyebrow">{t.plan}</p><h2 id="planner-heading">{t.plannerTitle}</h2><p>{t.plannerText}</p><div className="ft-brief"><span className="ft-brief-label">{t.summary}</span><pre>{brief}</pre><button type="button" onClick={copy} className="ft-copy">{copied===t.copied?<Check size={16}/>:<Copy size={16}/>} {t.copy}</button><span role="status" className="ft-copy-status">{copied}</span></div></div>
 <form onSubmit={submit} className="ft-planner-form"><label htmlFor="project-experience">{t.type}</label><select id="project-experience" value={product} onChange={e=>setProduct(e.target.value)}><option value="">{t.any}</option>{items.map(item=><option key={item.slug} value={item.slug}>{item.name}</option>)}</select><div className="ft-form-row"><div><label htmlFor="project-area">{t.area}</label><input id="project-area" inputMode="decimal" value={area} maxLength={12} aria-invalid={!!error} aria-describedby={error?'area-error':undefined} placeholder={t.areaPlaceholder} onChange={e=>{setArea(e.target.value);setError('');}}/></div><div><label htmlFor="project-city">{t.city}</label><input id="project-city" autoComplete="address-level2" maxLength={80} placeholder={t.cityPlaceholder} value={city} onChange={e=>setCity(e.target.value)}/></div></div>{error&&<p className="ft-form-error" role="alert" id="area-error">{error}</p>}<button className="ft-button" type="submit">{contact?<><Phone size={18}/>{t.continue}</>:<>{t.contactAction}<ArrowUpRight size={18}/></>}</button><p className="ft-form-note">{t.privacy}</p></form>
 </section>;
}
