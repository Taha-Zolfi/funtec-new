# Funtec — experience platform

A substantial modernization of the supplied Next.js application. Persian remains the default language, with complete English and Arabic versions of the refreshed public journeys.

## Run locally

Use Node.js 22.15+ (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The home, catalogue, journal and existing specialist attraction pages work without database or SMS credentials. Production builds use `npm run build` and `npm start`.

The original upload did not contain `public/` photography, videos, fonts, uploads, a database dump or Prisma schema. This version includes local fonts, original vector illustrations, a media fallback, a curated catalogue and reconstructed definitions for the three Prisma models used by live routes. Restore real photographs and videos to their original paths to show them instead of the fallback artwork.

## What changed

- Redesigned home, product collection, about, journal, contact and customer sign-in journeys with a shared navigation, typography and footer.
- Searchable, localized product collection with combined category and text filters; database products override the built-in collection by slug.
- Project brief builder with optional space/city details, local persistence between pages and clipboard copy. It opens the real contact flow; it does not claim to send an enquiry or store a lead on a server.
- Responsive layouts, native language selector, mobile navigation, keyboard focus, skip link, semantic forms, native FAQ disclosures and reduced-motion support.
- Correct document language/direction for each route, safe structured-data serialization and removal of placeholder verification/search metadata.
- Expiring signed administrator sessions, username verification, scrypt password hashes, real database roles, active-account checks, server-side database-session revocation and same-origin mutation checks. The hardcoded password/token and `NEXT_PUBLIC_ADMIN_PASSWORD` fallback are gone.
- Cryptographically generated six-digit SMS codes, HMAC-protected storage, atomic single-use consumption, persistent attempt limits, anchored phone validation and Persian/Arabic digit normalization.
- A request-local PostgreSQL transaction adapter that pins one connection until commit/rollback. Integer comparisons and SQL string literals are preserved; INSERT … ON CONFLICT … RETURNING IDs now work.
- Sanitized database rich text and content saves; safe JSON-LD on existing pages.
- Matched upload MIME/extensions and basic file signatures, random filenames, safer streaming, suffix byte ranges, attachment delivery for spreadsheets and no anonymous video-transcoding jobs.
- Content-only backups with explicit scope, schema/row validation, administrative permission checks, atomic restores and sequence repair. Credentials, OTPs, account roles and sessions are excluded.
- Updated framework and dependencies, removed unused vulnerable tooling, regression tests and deployment notes.

## Configure administration

Copy `.env.example` to `.env.local`. Generate a unique secret for each of `ADMIN_SESSION_SECRET` and `JWT_SECRET`, each at least 32 random characters.

For an administrator without a database, set `ADMIN_USERNAME` and `ADMIN_PASSWORD_HASH`:

```sh
npm run password:hash -- 'a-unique-password-of-at-least-12-characters'
```

Copy the generated hash into the environment file (quote the value if your shell/environment manager interprets `$`). Visit `/admin`. This mode authenticates an administrator but database-backed management actions still need a database; it does not fake successful writes.

For database accounts, set `DATABASE_URL`, `ADMIN_BOOTSTRAP_USERNAME` and a unique `ADMIN_BOOTSTRAP_PASSWORD` of at least 12 characters. On the first successful bootstrap attempt, the application creates a superadmin account only if the users table is empty. Remove the bootstrap password after creating the account. Existing users authenticate with their stored hashes and receive their actual role permissions.

`ADMIN_PASSWORD`, `ADMIN_SESSION_TOKEN` and public password environment variables are intentionally unsupported. Rotating an account's password invalidates its sessions. Database sessions can also be revoked server-side; standalone environment sessions expire after eight hours or become invalid when the password hash/secret changes.

## Database setup and migration

**Do not run Prisma `db push` against the existing production database.** Its original schema was absent from the upload.

- `database/001_core.sql` is a reviewed-by-code baseline for a **new empty staging database**. It defines the tables used by the supplied core routes. It is not a recovered copy of your production schema.
- `prisma/schema.prisma` reconstructs `PageContent`, `AllowedLogin` and `AllowedPhoneService` from application usage. Confirm table/column names against the real database; especially the quoted `PageContent` fields and allowed-phone relations.
- For an existing installation, compare table definitions and review `database/002_auth_hardening.sql`. The new code requires `login_codes.attempts`, a code column able to hold a 64-character digest, and `admin_sessions.token_hash`, `user_id` and `expires_at`. That migration intentionally clears previous OTPs and sessions.
- Existing 4-digit plaintext codes and predictable admin cookies are not accepted. Users must sign in again.
- Back up the real database using PostgreSQL tooling before any migration. Stage and verify role permissions, content writes, foreign keys, uniqueness constraints and restore behavior before production rollout.

Version 2 application backups contain portable content only. Older version 1 dumps are rejected rather than partially restored. Restore is all-or-nothing. Merge upserts supplied IDs. Replace requires a complete backup and can be rejected by foreign keys outside the content scope; it never uses `CASCADE` to clear unrelated account data. Use native database tooling for full disaster recovery or large datasets.

## SMS and uploads

Set `MELIPAYAMAK_API_KEY` and `MELIPAYAMAK_FROM_NUMBER` to enable SMS. No code is returned in API responses. The provider has a 10-second timeout and failed sends remove their pending code. Verify the provider's response contract in staging before enabling customer login.

The in-process rate limiter is bounded and useful for one Node process. Multiple replicas need a shared rate limiter (gateway/Redis). OTP attempts also persist in PostgreSQL. Set `TRUST_PROXY=true` **only** when your reverse proxy overwrites client-supplied forwarding headers. Otherwise the shared fallback bucket intentionally limits all unverified traffic together.

Uploads are stored in the local `uploads/` directory; deploy with a durable volume or replace this adapter with object storage. Configure the reverse proxy body-size limit (200 MiB plus multipart overhead), timeouts and request throttling. Basic signatures are not malware scanning. Uploading spreadsheets does not execute or import them. `ffmpeg` is optional; video posters are generated only on authenticated upload.

The existing TinyMCE editor can use `NEXT_PUBLIC_TINYMCE_API_KEY` (a public editor key, never an application password).

## Retained and incomplete legacy modules

The supplied archive calls several endpoints that it does not implement: `/api/services`, `/api/hero-slides`, `/api/simple-service-requests`, `/api/comments`, `/api/cabins`, `/api/timeline`, and navbar management. Their legacy component code remains available. Admin navigation hides the absent services, requests and slider modules rather than presenting dead controls. They are not claimed as working integrations. Core public navigation uses the supported journeys, and the redesigned home no longer depends on the absent slider API.

The existing attraction detail pages, long-form articles, print catalogue and visual editors are retained. Their bespoke content/specifications and legacy interactive sections have not all been individually verified. Several original pages contain commercial claims, specifications, dates and testimonials; have your team verify those before launch. The new public landing pages avoid adding numerical performance claims or invented testimonials.

## Validation

```sh
npm test
npm run build
npm audit
```

The automated suite covers credentials, sessions, origin protection, code hashing, phone normalization, SQL conversion, transaction commit/rollback/release, HTML sanitization, JSON-LD injection, category/search behavior, rate limits, backup validation and byte-range parsing.

See `UPGRADE_NOTES.md` for the exact checks and remaining environment limits from this upgrade.
