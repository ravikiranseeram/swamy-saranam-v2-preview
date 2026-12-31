SWAMY SARANAM TRACKER 2.0 — PREVIEW PACKAGE

Files:
- index.html: Supabase-connected count-only tracker preview.
- supabase/functions/admin-manage-devotee/index.ts: secure admin account management Edge Function.

IMPORTANT:
1. Existing SQL Foundation + Daily Verification must already be run in the NEW Supabase project.
2. Publish this index.html to the GitHub Pages repository after reviewing it.
3. Deploy the Edge Function before enabling admin create/reset features (not yet surfaced in this preview UI).
4. This package does not migrate old project data. Do not delete the old project.
5. Offline counts are stored locally in IndexedDB and uploaded after reconnect or SYNC NOW.
6. The Supabase RPC allows 1–500 chants per request. This UI splits queued counts into compliant batches.
7. Admin dashboard reads totals and profiles. Archive/delete and devotee creation/reset require additional secure server-side functions and are not implemented in this preview UI.
8. Keep service_role key server-side only; never place it in index.html.
