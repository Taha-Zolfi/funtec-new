const fs = require('fs');
const path = require('path');
const { getWritableDb } = require('../lib/db.js');

async function migrateNavbar() {
  const db = await getWritableDb();

  try {
    console.log('Starting navbar migration...');
    await db.exec('BEGIN TRANSACTION;');

    // Clear existing data
    console.log('Clearing existing navbar data...');
    await db.run('DELETE FROM navbar_category_translations');
    await db.run('DELETE FROM navbar_categories');
    // Reset autoincrement sequence for sqlite
    await db.run("DELETE FROM sqlite_sequence WHERE name='navbar_categories';");
    await db.run("DELETE FROM sqlite_sequence WHERE name='navbar_category_translations';");


    // Load data from JSON files
    const localesDir = path.join(process.cwd(), 'src', 'locales');
    const faData = JSON.parse(fs.readFileSync(path.join(localesDir, 'fa', 'common.json'), 'utf-8'));
    const enData = JSON.parse(fs.readFileSync(path.join(localesDir, 'en', 'common.json'), 'utf-8'));
    const arData = JSON.parse(fs.readFileSync(path.join(localesDir, 'ar', 'common.json'), 'utf-8'));

    const menuItemsFa = faData.nav.menuItems;
    const menuItemsEn = enData.nav.menuItems;
    const menuItemsAr = arData.nav.menuItems;

    async function processMenuItems(faItems, enItems, arItems, parentId = null) {
      for (let i = 0; i < faItems.length; i++) {
        const faItem = faItems[i];
        const enItem = enItems[i];
        const arItem = arItems[i];

        const result = await db.run(
          'INSERT INTO navbar_categories (parent_id, icon, sort_order, is_active) VALUES (?, ?, ?, ?)',
          [parentId, faItem.icon || null, i, 1]
        );
        const categoryId = result.lastID;

        await db.run(
          'INSERT INTO navbar_category_translations (category_id, locale, title, href) VALUES (?, ?, ?, ?)',
          [categoryId, 'fa', faItem.title, faItem.href || null]
        );
        await db.run(
          'INSERT INTO navbar_category_translations (category_id, locale, title, href) VALUES (?, ?, ?, ?)',
          [categoryId, 'en', enItem.title, enItem.href || null]
        );
        await db.run(
          'INSERT INTO navbar_category_translations (category_id, locale, title, href) VALUES (?, ?, ?, ?)',
          [categoryId, 'ar', arItem.title, arItem.href || null]
        );

        console.log(`Inserted category '${enItem.title}' with ID ${categoryId}`);

        if (faItem.children && faItem.children.length > 0) {
          await processMenuItems(faItem.children, enItem.children, arItem.children, categoryId);
        }
      }
    }

    await processMenuItems(menuItemsFa, menuItemsEn, menuItemsAr);

    await db.exec('COMMIT;');
    console.log('Navbar migration completed successfully!');
  } catch (error) {
    await db.exec('ROLLBACK;');
    console.error('Failed to migrate navbar data:', error);
  } finally {
    await db.close();
  }
}

migrateNavbar();
