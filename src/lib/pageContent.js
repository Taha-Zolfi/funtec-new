// src/lib/pageContent.js
//
// SERVER-ONLY database helpers for hardcoded page content overrides.
// This file imports Prisma, so it must NEVER be imported from a client
// component. Client code should use the /api/page-content routes instead.

import { prisma } from './prisma';
import { getBaseNews, getBaseNewsDB } from './staticContent';

export async function getPageContent(entityType, entitySlug, locale = 'fa') {
    try {
        const row = await prisma.pageContent.findUnique({
            where: {
                entityType_entitySlug_locale: {
                    entityType,
                    entitySlug,
                    locale,
                }
            }
        });
        return row ? row.data : null;
    } catch (e) {
        console.error('getPageContent error', e);
        return null;
    }
}

export async function listPageContent(entityType = null) {
    try {
        const rows = entityType
            ? await prisma.pageContent.findMany({ where: { entityType } })
            : await prisma.pageContent.findMany();
        return rows;
    } catch (e) {
        console.error('listPageContent error', e);
        return [];
    }
}

export async function listAllHardcodedOverrides() {
    try {
        const rows = await prisma.pageContent.findMany({
            where: { entityType: 'hardcoded' }
        });
        return rows;
    } catch (e) {
        console.error('listAllHardcodedOverrides error', e);
        return [];
    }
}

export async function applyHardcodedOverrides(entityKey, slugs, locale) {
    if (!Array.isArray(slugs) || slugs.length === 0) return [];
    try {
        const rows = await prisma.pageContent.findMany({
            where: {
                entityType: entityKey,
                entitySlug: { in: slugs },
                locale,
            }
        });
        return rows;
    } catch (e) {
        console.error('applyHardcodedOverrides error', e);
        return [];
    }
}

export async function getHardcodedNewsOverrides() {
    try {
        const rows = await prisma.pageContent.findMany({
            where: { entityType: 'hardcoded_news' }
        });
        const bySlug = new Map();
        for (const r of rows) {
            if (!bySlug.has(r.entitySlug)) bySlug.set(r.entitySlug, {});
            bySlug.get(r.entitySlug)[r.locale] = r.data;
        }
        return bySlug;
    } catch (e) {
        console.error('getHardcodedNewsOverrides error', e);
        return new Map();
    }
}

export async function getMergedHardcodedNews(locale) {
    const overrides = await applyHardcodedOverrides(
        'hardcoded_news',
        getBaseNews().map(n => n.slug),
        locale
    );
    const { getCustomNewsSync } = await import('./staticContent');
    // PageContent.data is JSON text. A partial edit (for example just a new
    // image) leaves blank fields in the saved form, so retain their defaults.
    const edits = new Map();
    for (const { entitySlug, data } of overrides) {
        try {
            const values = JSON.parse(data);
            const fields = Object.entries(values).filter(([, value]) => value != null && value !== '');
            edits.set(entitySlug, Object.fromEntries(fields));
        } catch {
            // Ignore an invalid row without dropping the remaining guides.
        }
    }
    return getCustomNewsSync(locale, edits);
}

export async function getMergedHardcodedNewsDB() {
    const overrides = await getHardcodedNewsOverrides();
    const { getCustomNewsDBSync } = await import('./staticContent');
    return getCustomNewsDBSync(overrides);
}

export async function getVisualEdits(entityType, entitySlug, locale) {
    try {
        const row = await prisma.pageContent.findUnique({
            where: {
                entityType_entitySlug_locale: { entityType, entitySlug, locale }
            }
        });
        if (!row) return { edits: [] };
        let parsed = null;
        try { parsed = JSON.parse(row.data); } catch { parsed = { edits: [] }; }
        return parsed && Array.isArray(parsed.edits) ? parsed : { edits: [] };
    } catch (e) {
        console.error('getVisualEdits error', e);
        return { edits: [] };
    }
}

export async function saveVisualEdits(entityType, entitySlug, locale, payload) {
    const dataString = JSON.stringify(payload || { edits: [] });
    const row = await prisma.pageContent.upsert({
        where: { entityType_entitySlug_locale: { entityType, entitySlug, locale } },
        create: { entityType, entitySlug, locale, data: dataString },
        update: { data: dataString },
    });
    return row;
}
