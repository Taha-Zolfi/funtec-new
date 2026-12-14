// مسیر: src/lib/api.js

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

async function handleResponse(response) {
  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`API Error: ${response.status} - ${response.statusText} - ${errorBody}`);
  }
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.indexOf("application/json") !== -1) {
    return response.json();
  }
  return {};
}

function getUrl(path) {
  return `${API_BASE_URL}${path}`;
}

export const api = {
  // --- Product Operations ---
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/products?${query}`)).then(handleResponse);
  },
  getProduct: (id, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/products/${id}?${query}`)).then(handleResponse);
  },
  createProduct: (productData) => fetch(getUrl('/products'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(productData) }).then(handleResponse),
  updateProduct: (id, productData) => fetch(getUrl(`/products/${id}`), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(productData) }).then(handleResponse),
  deleteProduct: (id) => fetch(getUrl(`/products/${id}`), { method: 'DELETE' }).then(handleResponse),
  
  // --- Service Operations ---
  getServices: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/services?${query}`)).then(handleResponse);
  },
  getService: (id, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/services/${id}?${query}`)).then(handleResponse);
  },
  createService: (serviceData) => fetch(getUrl('/services'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(serviceData) }).then(handleResponse),
  updateService: (id, serviceData) => fetch(getUrl(`/services/${id}`), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(serviceData) }).then(handleResponse),
  deleteService: (id) => fetch(getUrl(`/services/${id}`), { method: 'DELETE' }).then(handleResponse),

  // --- News Operations ---
  getNews: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/news?${query}`)).then(handleResponse);
  },
  getNewsItem: (id, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/news/${id}?${query}`)).then(handleResponse);
  },
  createNews: (newsData) => fetch(getUrl('/news'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newsData) }).then(handleResponse),
  updateNews: (id, newsData) => fetch(getUrl(`/news/${id}`), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newsData) }).then(handleResponse),
  deleteNews: (id) => fetch(getUrl(`/news/${id}`), { method: 'DELETE' }).then(handleResponse),

  // --- Comment Operations ---
  submitComment: (productId, commentData) => fetch(getUrl('/comments'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId, ...commentData }) }).then(handleResponse),
  
  // --- Cabin & Timeline Operations ---
  getCabins: () => fetch(getUrl('/cabins')).then(handleResponse),
  updateCabin: (id, cabinData) => fetch(getUrl(`/cabins/${id}`), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cabinData) }).then(handleResponse),
  
  getTimelineItems: () => fetch(getUrl('/timeline')).then(handleResponse),
  
  createTimelineItem: (itemData) => fetch(getUrl('/timeline'), { 
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify(itemData) 
  }).then(handleResponse),
  
  // [FIX] اصلاح تابع به‌روزرسانی برای هماهنگی با بک‌اند
  updateTimelineItem: (id, itemData) => fetch(getUrl('/timeline'), { // به آدرس /timeline می‌فرستد
    method: 'PUT', 
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify({ id, ...itemData }) // id را هم در body می‌فرستد
  }).then(handleResponse),
  
  // [FIX] اصلاح تابع حذف برای هماهنگی با بک‌اند
  deleteTimelineItem: (id) => fetch(getUrl('/timeline'), { // ۱. به آدرس /api/timeline درخواست می‌فرستد
    method: 'DELETE', 
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify({ id }) // ۲. شناسه را در بدنه (body) درخواست قرار می‌دهد
  }).then(handleResponse),

  // --- File Upload ---
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(getUrl('/upload'), { method: 'POST', body: formData });
    return handleResponse(response);
  },

  // --- Backup / Restore ---
  downloadBackup: async () => {
    const res = await fetch(getUrl('/admin/backup'), { method: 'GET' });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || 'Backup failed');
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const disposition = res.headers.get('Content-Disposition') || '';
    const match = disposition.match(/filename="?([^"]+)"?/);
    const filename = match ? match[1] : `funtec-backup-${new Date().toISOString()}.json`;
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    return { filename };
  },
  restoreBackup: async (json, mode = 'merge') => {
    const res = await fetch(`${getUrl('/admin/backup')}?mode=${encodeURIComponent(mode)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof json === 'string' ? json : JSON.stringify(json),
    });
    return handleResponse(res);
  },

  // --- Page Content (hardcoded news/products overrides) ---
  getPageContent: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/page-content?${query}`)).then(handleResponse);
  },
  adminGetPageContent: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(getUrl(`/admin/page-content?${query}`)).then(handleResponse);
  },
  adminSavePageContent: (entityType, entitySlug, locale, data) => fetch(getUrl('/admin/page-content'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ entityType, entitySlug, locale, data }),
  }).then(handleResponse),
  adminDeletePageContent: (target) => {
    const params = new URLSearchParams();
    if (typeof target === 'object' && target !== null) {
      Object.entries(target).forEach(([key, value]) => {
        if (value !== undefined && value !== null) params.set(key, value);
      });
    } else {
      params.set('id', target);
    }
    return fetch(getUrl(`/admin/page-content?${params.toString()}`), { method: 'DELETE' }).then(handleResponse);
  },
};
