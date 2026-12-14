// مسیر: src/lib/db.js
import { prisma } from './prisma';

/**
 * Legacy support for parts of the app still expecting a "db" object with .all, .get, .run
 * However, we strongly recommend using Prisma directly: import { prisma } from '@/lib/prisma'
 * 
 * Note: Prisma manages connection pooling automatically. The close() method is a no-op
 * as Prisma handles connection lifecycle internally.
 */

// PostgreSQL compatibility: Convert SQLite-style queries to PostgreSQL
function convertToPostgreSQL(sql, params = []) {
  const actualParams = Array.isArray(params) ? params : (params === undefined || params === null ? [] : [params]);

  // Convert boolean values (SQLite uses 1/0, PostgreSQL uses true/false)
  let processedSql = sql
    .replace(/is_active\s*=\s*1(?=\s|$|,|;|\))/g, 'is_active = true')
    .replace(/is_active\s*=\s*0(?=\s|$|,|;|\))/g, 'is_active = false')
    .replace(/=\s*1(\s|$|,|;|\))/g, '= true$1')
    .replace(/=\s*0(\s|$|,|;|\))/g, '= false$1')
    .replace(/<>\s*1(\s|$|,|;|\))/g, '<> true$1')
    .replace(/<>\s*0(\s|$|,|;|\))/g, '<> false$1');

  // Convert SQLite placeholders (?) to PostgreSQL placeholders ($1, $2, ...)
  let i = 1;
  const pgSql = processedSql.replace(/\?/g, () => `$${i++}`);

  return { sql: pgSql, params: actualParams };
}

export async function getDb() {
  const dbObj = {
    all: async (sql, params = []) => {
      // PostgreSQL: Check for information_schema instead of sqlite_master
      if (sql.includes('sqlite_master')) {
        // Return empty result for compatibility
        return [];
      }

      // Check for PRAGMA statements (SQLite-specific)
      if (sql.trim().toUpperCase().startsWith('PRAGMA')) {
        // PRAGMA is SQLite-specific, return empty for PostgreSQL
        return [];
      }

      const { sql: pgSql, params: actualParams } = convertToPostgreSQL(sql, params);

      if (process.env.DEBUG_DB && process.env.NODE_ENV === 'development') {
        console.log(`[DB Query] ${pgSql}`, actualParams);
      }

      try {
        return await prisma.$queryRawUnsafe(pgSql, ...actualParams);
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error('[DB Query Error]', pgSql, error);
        }
        throw error;
      }
    },
    get: async (sql, params = []) => {
      const results = await dbObj.all(sql, params);
      return results[0] || null;
    },
    run: async (sql, params = []) => {
      // PostgreSQL doesn't have sqlite_sequence
      if (sql.includes('sqlite_sequence')) {
        return { lastID: null, changes: 0 };
      }

      let { sql: pgSql, params: actualParams } = convertToPostgreSQL(sql, params);

      const isInsert = pgSql.trim().toUpperCase().startsWith('INSERT');
      const hasOnConflict = pgSql.toUpperCase().includes('ON CONFLICT');

      try {
        // INSERTs with ON CONFLICT DO NOTHING/UPDATE don't need RETURNING,
        // and many target tables (e.g. admin_role_permissions) have composite
        // primary keys with no `id` column. Use $executeRawUnsafe for those.
        if (isInsert && hasOnConflict) {
          try {
            const changes = await prisma.$executeRawUnsafe(pgSql, ...actualParams);
            return { lastID: null, changes };
          } catch (e) {
            if (e.code === '23505') return { lastID: null, changes: 0 };
            throw e;
          }
        }

        if (isInsert) {
          // Need lastID: try RETURNING id, fall back if table has no `id` column
          const wantsReturning = pgSql.toUpperCase().includes('RETURNING');
          if (!wantsReturning) {
            const insertMatch = pgSql.match(/INSERT\s+INTO\s+(\w+)/i);
            if (insertMatch) {
              pgSql = pgSql.replace(/;?\s*$/, ' RETURNING id');
            }
          }
          try {
            const result = await prisma.$queryRawUnsafe(pgSql, ...actualParams);
            return { lastID: result[0]?.id ?? null, changes: Array.isArray(result) ? result.length || 1 : 1 };
          } catch (innerErr) {
            if (innerErr?.code === '42703' && /column "id" does not exist/i.test(innerErr?.message || '')) {
              const stripped = pgSql.replace(/\s+RETURNING\s+id\s*$/i, '');
              const changes = await prisma.$executeRawUnsafe(stripped, ...actualParams);
              return { lastID: null, changes };
            }
            throw innerErr;
          }
        }

        // UPDATE / DELETE / other
        const result = await prisma.$executeRawUnsafe(pgSql, ...actualParams);
        return { lastID: null, changes: result };
      } catch (e) {
        throw e;
      }
    },
    prepare: async (sql) => {
      return {
        run: async (...params) => {
          // Handle both array and multiple arguments
          const actualParams = params.length === 1 && Array.isArray(params[0]) ? params[0] : params;
          return dbObj.run(sql, actualParams);
        },
        finalize: async () => {
          // No-op: Prisma handles prepared statements automatically
        }
      };
    },
    exec: async (sql) => {
      // PostgreSQL uses BEGIN/COMMIT/ROLLBACK for transactions
      // Prisma handles transactions via $transaction(), but we'll allow raw SQL
      const upperSql = sql.toUpperCase().trim();

      if (upperSql.startsWith('BEGIN') || upperSql.startsWith('COMMIT') || upperSql.startsWith('ROLLBACK')) {
        // For PostgreSQL, these are valid but Prisma manages transactions differently
        // We'll execute them but note that Prisma's transaction management is preferred
        try {
          await prisma.$executeRawUnsafe(sql);
          return;
        } catch (error) {
          // In Prisma, transactions should use $transaction() method
          if (process.env.NODE_ENV === 'development') {
            console.warn('Raw transaction SQL executed. Consider using prisma.$transaction() instead.');
          }
          throw error;
        }
      }

      const { sql: pgSql, params: actualParams } = convertToPostgreSQL(sql, []);

      // Handle boolean defaults
      let processedSql = pgSql
        .replace(/is_active\s*BOOLEAN\s*DEFAULT\s*1/gi, 'is_active BOOLEAN DEFAULT true')
        .replace(/is_active\s*=\s*1(?=\s|$|,|;|\))/g, 'is_active = true')
        .replace(/is_active\s*=\s*0(?=\s|$|,|;|\))/g, 'is_active = false')
        .replace(/=\s*1(\s|$|,|;|\))/g, '= true$1')
        .replace(/=\s*0(\s|$|,|;|\))/g, '= false$1');

      return prisma.$executeRawUnsafe(processedSql);
    },
    close: async () => {
      // No-op: Prisma manages connection pooling automatically
      // Connections are reused from the pool and don't need explicit closing
      // The pool is managed by Prisma and closed when the application shuts down
    },
  };
  return dbObj;
}

export async function getWritableDb() {
  return getDb();
}

/**
 * No-ops: Prisma handles architecture through schema and migrations
 */
export async function initializeDb() {
  return getDb();
}

export async function setupDatabase() {
  return true;
}

export { prisma };