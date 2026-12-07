# Studyhall v1.15.1 — admission conversation and receipt sharing

Deploy the backend ZIP directly in GoDaddy (package.json and server.js at root), and upload the matching frontend files to the GitHub Pages repository root. Preserve existing environment secrets, database, file-signing state and uploaded documents. No new schema migration is required relative to v1.15.0. Do not import the full schema into a populated database. If upgrading an earlier version, follow the existing v1.15.0 migration notes.

Keep WHATSAPP_MODE=test and WHATSAPP_TEST_RECIPIENTS=917871617116. Keep existing WHATSAPP_PAYMENT_ADMIN_KEY (or the supported WHATSAPP_DIAGNOSTICS_KEY fallback), the approved service template, and existing Meta callback. STUDYHALL_FRONTEND_URL and STUDYHALL_PUBLIC_FORM_URL should be https://prasath09.github.io/studyhall; PUBLIC_BASE_URL remains the GoDaddy URL. Health: /api/health must report 1.15.1. This is keyless staging software; do not deploy with real student records on a publicly accessible API.

## New behavior
- Monthly subscription leads to an interactive list with ANY first and up to seven seat rows plus previous/next navigation (maximum ten rows total). Availability rechecked at selection and before payment instructions. Proceed confirms consent to service updates; exit acknowledges without creating a payment request.
- Payment list shows monthly rate, prorated first-month amount for joining today, deposit, total and UPI/Cash/Contact Admin/See You Next Time.
- UPI/Cash creates a pre-admission request and provisionally reserves the selected seat (ANY picks the first available seat). UPI hold is 24 hours unless a receipt is received; cash requests stay held pending review. Staff should review/reject stale cash requests. Cash and UPI receipt approval can confirm or change the reserved seat before issuing the form. Actual bank credit/cash must be verified; no ledger posting before final admission approval. Existing partial-payment policy and adjusted collection targets remain.
- Contact Admin displays 7871617116, offers Drop a Request, saves text as a New Request with Pay Later preference. Admin reviews the request in WhatsApp Registration, selects seat/date, and explicitly checks Approve & send registration form now (full dues remain outstanding) to issue the form without verified payment. Otherwise admin can request a payment amount first. No implicit fee waiver.
- Receipt modal has Send via WhatsApp. Uses existing payment admin key, resolves the member's registered phone server-side, and sends a signed printable receipt link valid 30 days. Does not add a payment or generate a new receipt number. Consent and recipient allowlist remain enforced; outside the customer-service window an approved compatible utility template is needed. No direct PDF attachment or daily walk-in receipt sharing added.
- Existing reminder, post-admission document, renewal and payment queues retained. Tokenless form still needs staff identity verification.

## Acceptance testing
1. Run npm test (16 unit/mock/static tests). Check /api/health after deployment. Confirm frontend version 1.15.1.
2. From an authorized unregistered test number: HI → branch → monthly → seat list; navigate pages, choose ANY or a seat, Proceed, inspect exact amount; exit and confirm no request was created.
3. Choose UPI, upload a synthetic screenshot, check Receipt Review, confirm seat and verify actual test payment, check Form Sent link. Verify rejected and partial payment paths. Test competing seat selection and expired holds.
4. Repeat with Cash: check receipt review entry, confirm cash actually received, confirm seat and send registration form. Test rejection. Resolve pending requests between runs.
5. Contact Admin → Drop a Request → type request → New Request → choose seat and approve explicit Pay Later; check registration form delivery and outstanding balances.
6. Submit test registration, verify acknowledgement, final approval, ledger and document reminders. Open receipt modal; send using admin key and confirm message delivery and receipt link. Verify no duplicate ledger rows.
7. Confirm all earlier payment/renewal and document functions still work. Live MySQL, Meta, browser and hosting validation not performed locally; use synthetic data only.
