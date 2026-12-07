# Wayforward Studyhall v1.14.1 — deployment and acceptance

## Deployment
1. Back up the current v1.13.2 frontend, backend, database and existing environment secrets. Keep the previous release available. Restore the matching database backup if rolling back after new admissions have been processed; reconcile any intervening payments first.
2. TEST ONLY: keep WHATSAPP_MODE=test and authorized test recipients. No staff access key is required. Use an isolated synthetic database and private/network-restricted staging API; all staff RPCs are unauthenticated. Do not expose this API publicly with real data. If upgrading with existing encrypted files, retain FILE_URL_SECRET for the first successful startup, then remove it; the backend persists it in private_state/file-secret. Back up that file separately and preserve it across redeployments (optional STUDYHALL_LOCAL_STATE_DIR).
3. Deploy backend with Node 22 and `npm install --omit=dev`, then `npm start`. Tables in admission-schema.sql are created automatically; if CREATE privilege is absent, import that file with an authorized DB account before startup. Do not re-import old data or drop existing tables. MySQL max_allowed_packet should be at least 16 MB. Protect database backups. File signing and document encryption use the automatically persisted local secret. Do not delete or rotate it.
4. Deploy all frontend files to the existing GitHub Pages root. Preserve the correct API URL in api-config.js; if the website changes, set STUDYHALL_FRONTEND_URL and FRONTEND_ORIGINS accordingly. Backend and frontend must be upgraded together.
5. Retain the approved Meta utility template configured in WHATSAPP_TEMPLATE_SERVICE_UPDATE. Outside the 24-hour customer service window the system uses that template, with the three parameters in the existing guide. Confirm actual approved text, language and delivery before production. No template is created automatically. Keep WHATSAPP_MODE=test and WHATSAPP_TEST_RECIPIENTS set to authorized recipients for acceptance testing. Switch to production only after verification.
6. Keep the backend running continuously for the minute-based scheduler; reminders default to 10:00 AM Asia/Kolkata, configured in Student Documents. Check outbox failures and delivery status. Review stuck Sending records before attempting a repeat to avoid duplicate messages.

## Acceptance checklist (live staging required)
- Hi, all branches, live availability, preferred seats (up to three or ANY), all four payment preferences.
- Keyless admin access, new request, seat hold, fee proration based on joining date, approval and UPI instructions (787457851@sbi), expiry and replacement seat.
- Receipt image/PDF upload, bank verification, UTR, partial allocations, duplicate UTR rejection, receipt rejection and resend. Check amounts before approval. No payment ledger entries are made until final admission approval.
- Approved form token, prefilled details, application submission, old final review and allocation. Compare actual receipt amounts with ledger, deposit and outstanding balance. Test explicitly authorized Pay Later without a receipt.
- Admission message, photo upload and secure masked Aadhaar/alternative ID upload, independent review, document rejection, pause, exemption and STOP. Verify daily reminder only for missing documents and no duplicates after restart.
- Confirm existing non-WhatsApp registration, renewal, walk-in, payments, reports, backups and exports still work. Verify permissions and private upload access.

## Operational notes
- Default unpaid seat hold 24 hours; staff may set 1–168 hours. Receipt submission prevents automatic release while staff review. Paid cases needing cancellation/refund require manual reconciliation; there is no new automated refund screen.
- The existing first-month fee proration is retained. Partial and Pay Later payments are not treated as full payment. Pre-admission receipts remain staged until final application approval.
- Prefer masked Aadhaar or an alternative ID; use the private upload link and informed consent. Do not request an unmasked Aadhaar in WhatsApp. Restrict access to staff and set an appropriate retention policy.
- Tests in backend/tests are mocked workflow tests, not live MySQL, browser or Meta tests. Run `npm test`. Production deployment and provider template approval are not included.
