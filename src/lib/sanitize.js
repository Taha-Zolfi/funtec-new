import { publicLink } from './utils.js';
import sanitizeHtml from 'sanitize-html';
export function sanitizeRichText(value) {
 return sanitizeHtml(typeof value==='string'?value:'',{
  allowedTags:['p','br','strong','b','em','i','u','s','h2','h3','h4','ul','ol','li','blockquote','a','img','table','thead','tbody','tr','th','td','hr','span','div','figure','figcaption'],
  allowedAttributes:{a:['href','title'],img:['src','alt','width','height','loading'],th:['colspan','rowspan'],td:['colspan','rowspan'],'*':['dir','lang']},
  allowedSchemes:['http','https','mailto','tel'],allowProtocolRelative:false,
  transformTags:{a:(tagName, attrs) => ({tagName, attribs:{...attrs, href:publicLink(attrs.href), rel:'noopener noreferrer'}})},
 });
}
export function sanitizeContent(value) {
 if(typeof value==='string') return /<[^>]*>/.test(value)?sanitizeRichText(value):value;
 if(Array.isArray(value)) return value.map(sanitizeContent);
 if(value&&typeof value==='object') return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,sanitizeContent(item)]));
 return value;
}

export function sanitizeStoredJson(value) {
 if(typeof value !== 'string') return sanitizeContent(value);
 try { return JSON.stringify(sanitizeContent(JSON.parse(value))); }
 catch { return sanitizeRichText(value); }
}
