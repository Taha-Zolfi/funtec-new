// مسیر: src/lib/navbarData.js

import { getDb } from './db';

export async function getNavbarData({ locale = 'fa' } = {}) {
  const db = await getDb();
  
  const rows = await db.all(`
    SELECT 
      nc.id, nc.parent_id, nc.icon, nc.sort_order, nc.is_active,
      nct.title, nct.href, nct.locale
    FROM navbar_categories nc
    LEFT JOIN navbar_category_translations nct ON nc.id = nct.category_id AND nct.locale = ?
    WHERE nc.is_active = 1
    ORDER BY nc.sort_order ASC, nc.id ASC
  `, [locale]);

  // ساخت درخت چندسطحی مقاوم نسبت به ترتیب
  const categoryMap = new Map();
  const rootCategories = [];

  rows.forEach(row => {
    if (!categoryMap.has(row.id)) {
      categoryMap.set(row.id, {
        id: row.id,
        parent_id: row.parent_id,
        icon: row.icon,
        sort_order: row.sort_order,
        is_active: Boolean(row.is_active),
        title: row.title,
        href: row.href,
        children: []
      });
    } else {
      const existing = categoryMap.get(row.id);
      existing.parent_id = row.parent_id;
      existing.icon = row.icon;
      existing.sort_order = row.sort_order;
      existing.is_active = Boolean(row.is_active);
      existing.title = row.title;
      existing.href = row.href;
    }
  });

  categoryMap.forEach(node => {
    if (node.parent_id === null || typeof node.parent_id === 'undefined') {
      rootCategories.push(node);
    } else {
      const parent = categoryMap.get(node.parent_id);
      if (parent) parent.children.push(node);
    }
  });

  const sortTree = (nodes) => {
    nodes.sort((a, b) => (a.sort_order - b.sort_order) || (a.id - b.id));
    nodes.forEach(n => { if (Array.isArray(n.children) && n.children.length) sortTree(n.children); });
    return nodes;
  };

  return sortTree(rootCategories);
}

// تبدیل داده‌های دیتابیس به فرمت مورد نیاز کامپوننت Nav
export function formatNavbarData(categories) {
  return categories.map(category => {
    const formatted = {
      title: category.title,
      icon: category.icon,
      href: category.href
    };

    if (category.children && category.children.length > 0) {
      formatted.children = formatNavbarData(category.children);
    }

    return formatted;
  });
}
