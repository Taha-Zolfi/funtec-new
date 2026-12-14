'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';

const EDITABLE_SELECTOR = [
  'img',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'button', 'li', 'label',
  'figcaption', 'blockquote', 'cite', 'summary', 'dt', 'dd', 'td', 'th',
  '[class*="title"]', '[class*="subtitle"]', '[class*="text"]',
  '[class*="desc"]', '[class*="caption"]', '[class*="label"]',
].join(',');

function normalizeText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function shortHash(value) {
  let h = 2166136261;
  value = String(value || '');
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return (h >>> 0).toString(36);
}

function isVisible(el) {
  if (!el?.getBoundingClientRect) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return false;
  const style = window.getComputedStyle(el);
  return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) !== 0;
}

function hasOwnText(el) {
  for (const node of el.childNodes) {
    if (node.nodeType === 3 && normalizeText(node.textContent)) return true;
  }
  return false;
}

function isTextEditable(el) {
  if (!el || el.tagName === 'IMG') return false;
  if (el.closest('[data-visual-skip], script, style, noscript, svg')) return false;
  const text = normalizeText(el.innerText || el.textContent);
  if (!text || text.length > 900) return false;
  return hasOwnText(el) || el.children.length === 0;
}

function childIndex(el) {
  const parent = el.parentElement;
  if (!parent) return 1;
  const tag = el.tagName.toLowerCase();
  let index = 0;
  for (const sibling of parent.children) {
    if (sibling.tagName.toLowerCase() === tag) index++;
    if (sibling === el) return index;
  }
  return 1;
}

function selectorFor(el) {
  const parts = [];
  let node = el;
  while (node && node.nodeType === 1 && node !== document.documentElement) {
    if (node.id && node.id !== '__next') {
      parts.unshift(`${node.tagName.toLowerCase()}#${CSS.escape(node.id)}`);
      break;
    }
    parts.unshift(`${node.tagName.toLowerCase()}:nth-of-type(${childIndex(node)})`);
    node = node.parentElement;
    if (node && (node.tagName === 'MAIN' || node.tagName === 'ARTICLE')) {
      parts.unshift(`${node.tagName.toLowerCase()}:nth-of-type(${childIndex(node)})`);
      break;
    }
  }
  return parts.join(' > ');
}

function fingerprintFor(el, type) {
  const tag = el.tagName.toLowerCase();
  const cls = String(el.className || '').split(/\s+/).filter(Boolean).slice(0, 4).join('.');
  const value = type === 'image'
    ? `${el.getAttribute('alt') || ''}|${el.getAttribute('width') || ''}x${el.getAttribute('height') || ''}`
    : normalizeText(el.innerText || el.textContent).slice(0, 140);
  return `${tag}|${cls}|${shortHash(value)}`;
}

function scanCandidates() {
  return Array.from(document.querySelectorAll(EDITABLE_SELECTOR))
    .filter((el) => isVisible(el))
    .map((el) => {
      const type = el.tagName === 'IMG' ? 'image' : 'text';
      if (type === 'image') {
        if (!el.src || el.closest('[data-visual-skip]')) return null;
      } else if (!isTextEditable(el)) {
        return null;
      }
      return { el, type, selector: selectorFor(el), fingerprint: fingerprintFor(el, type) };
    })
    .filter(Boolean);
}

function findTarget(edit) {
  if (edit.selector) {
    try {
      const bySelector = document.querySelector(edit.selector);
      if (bySelector) return bySelector;
    } catch {}
  }
  if (edit.fingerprint) {
    const matches = scanCandidates().filter((candidate) => (
      candidate.type === edit.type && candidate.fingerprint === edit.fingerprint
    ));
    if (matches.length === 1) return matches[0].el;
  }
  return null;
}

function applyEdit(edit) {
  const el = findTarget(edit);
  if (!el || edit.value === undefined) return false;
  const nextValue = String(edit.value);

  if (edit.type === 'image') {
    const currentSrc = el.getAttribute('src') || '';
    let currentAbsolute = currentSrc;
    let nextAbsolute = nextValue;

    try {
      currentAbsolute = new URL(currentSrc, window.location.origin).href;
      nextAbsolute = new URL(nextValue, window.location.origin).href;
    } catch {}

    if (currentSrc === nextValue || currentAbsolute === nextAbsolute) return false;
    el.setAttribute('src', nextValue);
    return true;
  }

  let replaced = false;
  for (const node of el.childNodes) {
    if (node.nodeType === 3 && normalizeText(node.textContent)) {
      if (node.textContent === nextValue) return false;
      node.textContent = nextValue;
      replaced = true;
      break;
    }
  }
  if (!replaced) {
    if (el.textContent === nextValue) return false;
    el.textContent = nextValue;
  }
  return true;
}

export default function ApplyVisualEdits({ entityType, entitySlug, entitySlugs, locale }) {
  const editsRef = useRef([]);
  const applyingRef = useRef(false);
  const slugList = Array.from(new Set((entitySlugs || [entitySlug]).filter(Boolean)));
  const slugKey = slugList.join('|');

  const applyStoredEdits = () => {
    if (!editsRef.current.length || applyingRef.current) return;
    applyingRef.current = true;
    try {
      editsRef.current.forEach(applyEdit);
    } finally {
      setTimeout(() => {
        applyingRef.current = false;
      }, 0);
    }
  };

  useLayoutEffect(() => {
    if (!entityType || slugList.length === 0) return;
    let cancelled = false;

    Promise.all(slugList.map((slug) => {
      const params = new URLSearchParams({ entityType, entitySlug: slug, locale: locale || 'fa' });
      return fetch(`/api/page-content?${params.toString()}`, { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : { items: [] }))
        .catch(() => ({ items: [] }));
    }))
      .then((results) => {
        if (cancelled) return;
        const row = results
          .flatMap((json) => json.items || [])
          .find((r) => r.locale === (locale || 'fa') && Array.isArray((typeof r.data === 'string' ? JSON.parse(r.data) : r.data)?.edits));
        const data = typeof row?.data === 'string' ? JSON.parse(row.data) : row?.data;
        const edits = Array.isArray(data?.edits) ? data.edits : [];
        editsRef.current = edits;
        applyStoredEdits();
        requestAnimationFrame(applyStoredEdits);
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [entityType, slugKey, locale]);

  useEffect(() => {
    const timers = [50, 180, 600, 1400].map((delay) => setTimeout(() => {
      applyStoredEdits();
    }, delay));
    return () => timers.forEach(clearTimeout);
  }, [entityType, slugKey, locale]);

  useEffect(() => {
    if (!entityType || slugList.length === 0 || typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(() => {
      requestAnimationFrame(applyStoredEdits);
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, [entityType, slugKey, locale]);

  return null;
}
