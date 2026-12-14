const { PrismaClient } = require('@prisma/client');
const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

const prisma = new PrismaClient();

async function migrate() {
    const dbPath = path.join(process.cwd(), 'database', 'database.sqlite');
    const db = await open({ filename: dbPath, driver: sqlite3.Database });

    console.log('🧹 Cleaning up PostgreSQL for a fresh migration...');
    // پاکسازی برای جلوگیری از تداخل ID
    await prisma.productTranslation.deleteMany();
    await prisma.newsTranslation.deleteMany();
    await prisma.comment.deleteMany();
    await prisma.product.deleteMany();
    await prisma.news.deleteMany();
    // ... بقیه در صورت نیاز

    console.log('🚀 Starting clean migration...');

    try {
        const order = [
            { model: 'product', table: 'products' },
            { model: 'news', table: 'news' },
            { model: 'service', table: 'services' },
            { model: 'customer', table: 'customers' },
            { model: 'adminUser', table: 'admin_users' },
            { model: 'adminRole', table: 'admin_roles' },
            { model: 'adminPermission', table: 'admin_permissions' },
            { model: 'productTranslation', table: 'product_translations', parentField: 'productId', parentModel: 'product' },
            { model: 'newsTranslation', table: 'news_translations', parentField: 'newsId', parentModel: 'news' },
            { model: 'serviceTranslation', table: 'service_translations', parentField: 'serviceId', parentModel: 'service' },
            { model: 'comment', table: 'comments', parentField: 'productId', parentModel: 'product' },
            { model: 'cabin', table: 'cabins' },
            { model: 'timelineItem', table: 'timeline_items' },
            { model: 'heroSlide', table: 'hero_slides' },
            { model: 'heroSlideTranslation', table: 'hero_slide_translations' },
            { model: 'navbarCategory', table: 'navbar_categories' },
            { model: 'navbarCategoryTranslation', table: 'navbar_category_translations' },
            { model: 'adminRolePermission', table: 'admin_role_permissions' },
            { model: 'adminUserRole', table: 'admin_user_roles' }
        ];

        for (const item of order) {
            console.log(`📦 Processing ${item.table}...`);
            let rows = await db.all(`SELECT * FROM ${item.table}`);
            
            if (rows.length === 0) continue;

            const formatted = rows.map(row => {
                const obj = {};
                Object.keys(row).forEach(key => {
                    const camelKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
                    let val = row[key];
                    if (key === 'is_featured' || key === 'is_active') val = !!val;
                    if (['created_at', 'updated_at', 'expires_at'].includes(key) && val) {
                        val = new Date(val.replace(' ', 'T'));
                    }
                    obj[camelKey] = val;
                });
                return obj;
            });

            // فیلتر کردن ردیف‌های یتیم (Orphaned) که باعث ارور FK می‌شوند
            let dataToInsert = formatted;
            if (item.parentField && item.parentModel) {
                const parents = await prisma[item.parentModel].findMany({ select: { id: true } });
                const parentIds = new Set(parents.map(p => p.id));
                dataToInsert = formatted.filter(row => row[item.parentField] === null || parentIds.has(row[item.parentField]));
            }

            if (dataToInsert.length > 0) {
                await prisma[item.model].createMany({ data: dataToInsert, skipDuplicates: true });
                console.log(`✅ Migrated ${dataToInsert.length}/${rows.length} rows to ${item.table}`);
            }
        }

        console.log('✨ MIGRATION COMPLETE! All cleaned and transferred.');
    } catch (err) {
        console.error('❌ ERROR:', err);
    } finally {
        await db.close();
        await prisma.$disconnect();
    }
}

migrate();