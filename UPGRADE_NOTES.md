# Upgrade handoff

The uploaded source is preserved in the original conversation attachment. The updated archive excludes installed dependencies, build output, uploads, Git history and the original `.env`.

## Before deployment

1. Rotate the credentials included in the original `.env` and root-level database repair scripts. Those values were removed from this deliverable; removing them from code does not revoke them.
2. Restore original product photos, videos and uploaded files. New landing pages include self-contained vector artwork; legacy missing images have a local fallback.
3. Obtain the real PostgreSQL schema/dump, compare the reconstructed definitions, and stage the auth migration. No production database was contacted or migrated during this work.
4. Configure new secrets, bootstrap the correct administrator and verify real role assignments. Repeated login failures, inactive users, password rotation and logout should be checked against staging.
5. Test the SMS provider with a permitted test number; verify its application-level status format and error handling.
6. Decide whether to recover the missing legacy APIs listed in README or retire their corresponding admin controls.
7. Verify desktop/mobile layouts in a real browser and test the preserved specialist pages before release.

## Verification performed

- Production build completed successfully with Next.js 16.4.5 and React 19.3.1.
- Core regression suite passed; the final result is recorded in VALIDATION.md.
- No live database writes, SMS sends or production deployment were performed.
- Browser QA was unavailable: the provided preview daemon had no request mailbox. No screenshots or browser interaction results are claimed.
- The sandbox does not expose Linux current-process RSS accounting. The production build was run with a temporary, external diagnostic fallback for `process.memoryUsage()` (V8 heap statistics and `getrusage` peak RSS). This changes build telemetry only and is not included in the application or archive. Run a normal build on the deployment host.

## Source compatibility

Runtime: Node.js 22.15+; Next.js 16 App Router; React 19; PostgreSQL; optional ffmpeg. The application remains a normal self-hosted Node/Next application. No hosting migration was imposed on the existing project.
