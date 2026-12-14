// Self-contained script injected into the product iframe by VisualPageEditor.
// IDs are structural, not content-based, so edited text/images keep matching.

export const VISUAL_EDITOR_SCRIPT = `
(function () {
  if (window.__VISUAL_EDITOR_LOADED__) return;
  window.__VISUAL_EDITOR_LOADED__ = true;

  var state = { mode: 'view', edits: {}, items: [] };
  var EDITABLE_SELECTOR = [
    'img',
    'h1','h2','h3','h4','h5','h6','p','a','button','li','label',
    'figcaption','blockquote','cite','summary','dt','dd','td','th',
    '[class*="title"]','[class*="subtitle"]','[class*="text"]',
    '[class*="desc"]','[class*="caption"]','[class*="label"]'
  ].join(',');

  function send(type, payload) {
    try {
      var message = Object.assign({}, payload || {});
      message.source = 'visual-editor-child';
      message.type = type;
      window.parent.postMessage(message, '*');
    } catch (e) {}
  }

  function cssEscape(value) {
    if (window.CSS && CSS.escape) return CSS.escape(value);
    return String(value).replace(/[^a-zA-Z0-9_-]/g, '\\\\$&');
  }

  function shortHash(value) {
    var h = 2166136261;
    value = String(value || '');
    for (var i = 0; i < value.length; i++) {
      h ^= value.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return (h >>> 0).toString(36);
  }

  function normalizeText(value) {
    return String(value || '').replace(/\\s+/g, ' ').trim();
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var rect = el.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return false;
    var style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) !== 0;
  }

  function hasOwnText(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && normalizeText(n.textContent)) return true;
    }
    return false;
  }

  function isTextEditable(el) {
    if (!el || el.tagName === 'IMG') return false;
    if (el.closest('[data-visual-skip], script, style, noscript, svg, nav, header nav, footer')) return false;
    var text = normalizeText(el.innerText || el.textContent);
    if (!text || text.length > 900) return false;
    if (hasOwnText(el)) return true;
    return el.children.length === 0;
  }

  function isImageEditable(el) {
    return el && el.tagName === 'IMG' && (el.currentSrc || el.src || el.getAttribute('src')) && !el.closest('[data-visual-skip], nav, header nav, footer');
  }

  function childIndex(el) {
    var parent = el.parentElement;
    if (!parent) return 1;
    var tag = el.tagName.toLowerCase();
    var siblings = parent.children;
    var index = 0;
    for (var i = 0; i < siblings.length; i++) {
      if (siblings[i].tagName.toLowerCase() === tag) index++;
      if (siblings[i] === el) return index;
    }
    return 1;
  }

  function selectorFor(el) {
    var parts = [];
    var node = el;
    while (node && node.nodeType === 1 && node !== document.documentElement) {
      if (node.id && !/^__next$/.test(node.id)) {
        parts.unshift(node.tagName.toLowerCase() + '#' + cssEscape(node.id));
        break;
      }
      var part = node.tagName.toLowerCase() + ':nth-of-type(' + childIndex(node) + ')';
      parts.unshift(part);
      node = node.parentElement;
      if (node && (node.tagName === 'MAIN' || node.tagName === 'ARTICLE')) {
        parts.unshift(node.tagName.toLowerCase() + ':nth-of-type(' + childIndex(node) + ')');
        break;
      }
    }
    return parts.join(' > ');
  }

  function fingerprintFor(el, type) {
    var tag = el.tagName.toLowerCase();
    var cls = String(el.className || '').split(/\\s+/).filter(Boolean).slice(0, 4).join('.');
    var value = type === 'image'
      ? (el.getAttribute('alt') || '') + '|' + (el.getAttribute('width') || '') + 'x' + (el.getAttribute('height') || '')
      : normalizeText(el.innerText || el.textContent).slice(0, 140);
    return tag + '|' + cls + '|' + shortHash(value);
  }

  function idFor(selector, type) {
    return 've-' + type + '-' + shortHash(location.pathname + '|' + selector);
  }

  function findBySelector(selector) {
    if (!selector) return null;
    try { return document.querySelector(selector); } catch (e) { return null; }
  }

  function findByFingerprint(fingerprint, type) {
    if (!fingerprint) return null;
    var candidates = scanDOM(false).filter(function (item) {
      return item.type === type && item.fingerprint === fingerprint;
    });
    return candidates.length === 1 ? findBySelector(candidates[0].selector) : null;
  }

  function scanDOM(announce) {
    var all = Array.prototype.slice.call(document.querySelectorAll(EDITABLE_SELECTOR));
    var items = [];
    var seenSelector = {};
    all.forEach(function (el) {
      var type = el.tagName === 'IMG' ? 'image' : 'text';
      if (!isVisible(el)) return;
      if (type === 'image' ? !isImageEditable(el) : !isTextEditable(el)) return;
      var selector = selectorFor(el);
      if (!selector || seenSelector[selector]) return;
      seenSelector[selector] = true;
      var fingerprint = fingerprintFor(el, type);
      var id = idFor(selector, type);
      el.setAttribute('data-visual-id', id);
      el.setAttribute('data-visual-selector', selector);
      var edit = state.edits[id];
      var item = {
        id: id,
        selector: selector,
        fingerprint: fingerprint,
        type: type,
        tag: el.tagName.toLowerCase(),
        preview: type === 'image' ? (el.getAttribute('alt') || el.currentSrc || el.src) : normalizeText(el.innerText || el.textContent).slice(0, 160),
        value: edit && edit.value !== undefined ? edit.value : undefined,
        dirty: !!edit
      };
      if (type === 'image') {
        item.src = el.currentSrc || el.src || el.getAttribute('src') || '';
        item.alt = el.getAttribute('alt') || '';
      }
      items.push(item);
    });
    state.items = items;
    if (announce !== false) send('SCAN_RESULT', { items: items, url: location.pathname });
    return items;
  }

  function resolveEditTarget(edit, id) {
    return findBySelector(edit.selector) ||
      document.querySelector('[data-visual-id="' + id + '"]') ||
      findByFingerprint(edit.fingerprint, edit.type);
  }

  function applyEdit(id, edit) {
    if (!edit || edit.value === undefined) return false;
    var el = resolveEditTarget(edit, id);
    if (!el) return false;
    el.setAttribute('data-visual-id', id);
    if (edit.type === 'image') {
      el.setAttribute('src', edit.value);
      el.src = edit.value;
      return true;
    }
    var replaced = false;
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 3 && normalizeText(el.childNodes[i].textContent)) {
        el.childNodes[i].textContent = edit.value;
        replaced = true;
        break;
      }
    }
    if (!replaced) el.textContent = edit.value;
    return true;
  }

  function applyAll(edits) {
    state.edits = edits || {};
    scanDOM(false);
    var count = 0;
    Object.keys(state.edits).forEach(function (id) {
      if (applyEdit(id, state.edits[id])) count++;
    });
    scanDOM(true);
    send('EDITS_APPLIED', { count: count });
  }

  function enablePreviewMode() {
    document.documentElement.setAttribute('data-visual-editor-preview', '1');
    if (document.body) {
      document.body.setAttribute('data-visual-editor-preview', '1');
      document.body.classList.add('visual-editor-preview');
    }
    if (document.querySelector('style[data-visual-preview-style]')) return;
    var style = document.createElement('style');
    style.setAttribute('data-visual-preview-style', '1');
    style.textContent = [
      'html[data-visual-editor-preview="1"], html[data-visual-editor-preview="1"] body { min-height: 100% !important; height: auto !important; overflow: auto !important; scroll-behavior: auto !important; }',
      'html[data-visual-editor-preview="1"] body { background: #050505 !important; }',
      'html[data-visual-editor-preview="1"] body > * { visibility: visible !important; }',
      'html[data-visual-editor-preview="1"] [style*="opacity: 0"], html[data-visual-editor-preview="1"] [style*="opacity:0"] { opacity: 1 !important; }',
      'html[data-visual-editor-preview="1"] [style*="transform"] { transform: none !important; }',
      'html[data-visual-editor-preview="1"] .opacity-0 { opacity: 1 !important; }',
      'html[data-visual-editor-preview="1"] .translate-y-full, html[data-visual-editor-preview="1"] .-translate-y-full, html[data-visual-editor-preview="1"] .translate-x-full, html[data-visual-editor-preview="1"] .-translate-x-full { transform: none !important; }',
      'html[data-visual-editor-preview="1"] .fixed.bottom-0, html[data-visual-editor-preview="1"] [class*="fixed"][class*="bottom-0"] { display: none !important; }',
      'html[data-visual-editor-preview="1"] nav, html[data-visual-editor-preview="1"] header nav, html[data-visual-editor-preview="1"] [data-visual-skip] { pointer-events: none !important; }',
      'html[data-visual-editor-preview="1"] .lm-hero-content, html[data-visual-editor-preview="1"] .er-hero-content, html[data-visual-editor-preview="1"] .hc-hero-content { opacity: 1 !important; transform: none !important; animation: none !important; }',
      'html[data-visual-editor-preview="1"] .lm-section, html[data-visual-editor-preview="1"] .er-section, html[data-visual-editor-preview="1"] .hc-section, html[data-visual-editor-preview="1"] .section, html[data-visual-editor-preview="1"] section { opacity: 1 !important; transform: none !important; visibility: visible !important; }',
      'html[data-visual-editor-preview="1"] * { animation-delay: 0s !important; transition-delay: 0s !important; }',
      'html[data-visual-editor-preview="1"] img { visibility: visible !important; }',
      'html[data-visual-editor-preview="1"] img[data-nimg="fill"], html[data-visual-editor-preview="1"] img.object-cover, html[data-visual-editor-preview="1"] .object-cover { object-fit: contain !important; object-position: center center !important; }',
      'html[data-visual-editor-preview="1"] [style*="background-image"], html[data-visual-editor-preview="1"] .lm-hero-background, html[data-visual-editor-preview="1"] .er-hero-background, html[data-visual-editor-preview="1"] .hero-bg-wrap, html[data-visual-editor-preview="1"] .hero-bg, html[data-visual-editor-preview="1"] .hero-background { background-size: contain !important; background-repeat: no-repeat !important; background-position: center center !important; }',
      'html[data-visual-editor-preview="1"] .lm-hero-image, html[data-visual-editor-preview="1"] .er-hero-image, html[data-visual-editor-preview="1"] .hero-image { object-fit: contain !important; object-position: center center !important; }',
      'html[data-visual-editor-preview="1"] header[class*="min-h"], html[data-visual-editor-preview="1"] section[class*="min-h"], html[data-visual-editor-preview="1"] .lm-hero, html[data-visual-editor-preview="1"] .er-hero, html[data-visual-editor-preview="1"] .hero { min-height: 720px !important; height: auto !important; }'
    ].join('\\n');
    document.head.appendChild(style);
  }

  function enableEditMode() {
    disableEditMode();
    state.mode = 'edit';
    document.body.setAttribute('data-visual-mode', 'edit');
    var style = document.createElement('style');
    style.setAttribute('data-visual-style', '1');
    style.textContent = [
      '[data-visual-mode="edit"] [data-visual-id]{position:relative;transition:outline-color .12s ease, box-shadow .12s ease, background-color .12s ease;}',
      '[data-visual-mode="edit"] [data-visual-id]:hover{outline:2px solid #f59e0b!important;outline-offset:4px!important;box-shadow:0 0 0 6px rgba(245,158,11,.14)!important;cursor:text!important;}',
      '[data-visual-mode="edit"] img[data-visual-id]:hover{cursor:pointer!important;}',
      '[data-visual-mode="edit"] [data-visual-id].selected{outline:3px solid #10b981!important;outline-offset:5px!important;box-shadow:0 0 0 8px rgba(16,185,129,.14)!important;}',
      '[data-visual-mode="edit"] [contenteditable="true"]{outline:3px solid #2563eb!important;outline-offset:5px!important;background:#ffffff!important;color:#111827!important;text-shadow:none!important;-webkit-text-fill-color:#111827!important;box-shadow:0 18px 40px rgba(15,23,42,.22),0 0 0 8px rgba(37,99,235,.16)!important;border-radius:6px!important;min-height:1.4em!important;}',
      '[data-visual-mode="edit"] [contenteditable="true"] *{color:#111827!important;-webkit-text-fill-color:#111827!important;text-shadow:none!important;}',
      '[data-visual-mode="edit"] [data-visual-id]::before{content:attr(data-visual-label);position:absolute!important;z-index:2147483647!important;top:-26px!important;inset-inline-start:0!important;display:none!important;align-items:center!important;height:20px!important;padding:0 8px!important;border-radius:999px!important;background:#111827!important;color:#fff!important;font:600 11px/20px Arial,sans-serif!important;box-shadow:0 8px 20px rgba(0,0,0,.25)!important;pointer-events:none!important;}',
      '[data-visual-mode="edit"] [data-visual-id]:hover::before,[data-visual-mode="edit"] [data-visual-id].selected::before{display:inline-flex!important;}'
    ].join('\\n');
    document.head.appendChild(style);
    scanDOM(true);
    state.items.forEach(function (item) {
      var el = findBySelector(item.selector);
      if (el) el.setAttribute('data-visual-label', item.type === 'image' ? 'تصویر' : 'متن');
    });
    document.addEventListener('click', onClickCapture, true);
    document.addEventListener('keydown', onKeyDown, true);
  }

  function disableEditMode() {
    state.mode = 'view';
    document.body && document.body.removeAttribute('data-visual-mode');
    document.querySelectorAll('style[data-visual-style]').forEach(function (s) { s.remove(); });
    document.querySelectorAll('[data-visual-label]').forEach(function (el) { el.removeAttribute('data-visual-label'); });
    document.removeEventListener('click', onClickCapture, true);
    document.removeEventListener('keydown', onKeyDown, true);
    document.querySelectorAll('[contenteditable="true"]').forEach(function (el) { el.removeAttribute('contenteditable'); });
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') disableInlineEditors();
  }

  function disableInlineEditors() {
    document.querySelectorAll('[data-visual-id][contenteditable="true"]').forEach(function (el) {
      el.removeAttribute('contenteditable');
    });
  }

  function selectElement(el) {
    document.querySelectorAll('[data-visual-id].selected').forEach(function (n) { n.classList.remove('selected'); });
    el.classList.add('selected');
    send('SELECTED', { id: el.getAttribute('data-visual-id') });
  }

  function onClickCapture(e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var el = target.closest('[data-visual-id]');
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    selectElement(el);
    var id = el.getAttribute('data-visual-id');
    var item = state.items.find(function (x) { return x.id === id; }) || {};
    if (el.tagName === 'IMG') {
      send('EDIT_IMAGE_CLICK', { id: id });
      return;
    }
    if (el.getAttribute('contenteditable') !== 'true') {
      disableInlineEditors();
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'false');
      el.focus();
      try {
        var range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } catch (err) {}
      var commitTimer = null;
      var commit = function (finalize) {
        var value = normalizeText(el.innerText || el.textContent);
        state.edits[id] = {
          id: id,
          selector: item.selector || el.getAttribute('data-visual-selector') || selectorFor(el),
          fingerprint: item.fingerprint || fingerprintFor(el, 'text'),
          value: value,
          type: 'text'
        };
        send('EDIT_CHANGED', { edit: state.edits[id] });
        if (finalize) scanDOM(true);
      };
      var onInput = function () {
        clearTimeout(commitTimer);
        commitTimer = setTimeout(function () { commit(false); }, 120);
      };
      el.addEventListener('input', onInput);
      el.addEventListener('keyup', onInput);
      el.addEventListener('blur', function once() {
        clearTimeout(commitTimer);
        el.removeEventListener('blur', once);
        el.removeEventListener('input', onInput);
        el.removeEventListener('keyup', onInput);
        commit(true);
        el.removeAttribute('contenteditable');
      }, { once: true });
    }
  }

  window.addEventListener('message', function (e) {
    var msg = e.data || {};
    if (msg.source !== 'visual-editor-parent') return;
    if (msg.type === 'SET_MODE') {
      msg.mode === 'edit' ? enableEditMode() : disableEditMode();
      send('MODE_CHANGED', { mode: state.mode });
    } else if (msg.type === 'SCAN') {
      scanDOM(true);
    } else if (msg.type === 'APPLY_EDITS') {
      applyAll(msg.edits || {});
    } else if (msg.type === 'FOCUS_ITEM') {
      var edit = state.edits[msg.id] || state.items.find(function (x) { return x.id === msg.id; }) || {};
      var el = resolveEditTarget(edit, msg.id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        selectElement(el);
      }
    } else if (msg.type === 'PING') {
      send('PONG', { mode: state.mode, url: location.pathname });
    }
  });

  function boot() {
    enablePreviewMode();
    scanDOM(true);
    send('READY', { url: location.pathname });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
`;
