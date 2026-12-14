import path from 'node:path';
import { defineConfig } from 'prisma/config';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config'; // <--- این خط رو اضافه کن

export default defineConfig({
    earlyAccess: true,
    schema: path.join('prisma', 'schema.prisma'),
    // Prisma 7: datasource url must be provided via prisma.config.ts (not schema.prisma)
    datasource: {
        url: process.env.DATABASE_URL,
    },
    migrate: {
        async adapter() {
            const { Pool } = await import('pg');
            const pool = new Pool({
                connectionString: process.env.DATABASE_URL,
            });
            return new PrismaPg(pool);
        },
    },
});
