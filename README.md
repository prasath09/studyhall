# v1.16.3 — Existing Student WhatsApp Services

See [DEPLOYMENT-v1.16.3.md](DEPLOYMENT-v1.16.3.md) for the current release, upgrade instructions and acceptance checklist. Previous release notes follow.

# Wayforward Studyhall v1.16.1

**Current instructions:** See [DEPLOYMENT-v1.16.1.md](DEPLOYMENT-v1.16.1.md). The release uses authenticated staff sessions; older instructions below describe previous versions and must not be used for current authentication settings.

---

# v1.15.0 release note

See DEPLOYMENT-v1.15.0.md for the new WhatsApp payment workflow, staging configuration and acceptance checklist. Older release notes below are retained for reference.

# Studyhall GitHub Pages frontend

Upload these files to the root of the GitHub Pages repository:

- `index.html` — admin interface
- `register.html` — public student registration
- `daily.html` — public daily walk-in form
- `payment-upload.html` — public payment receipt upload
- `application.html` — printable application page (`?memberId=...`)
- `api-config.js` and `api-client.js` — API connection and Apps Script call bridge

`api-config.js` is set to the API base URL supplied for this release. The Node API must allow the GitHub Pages origin in `FRONTEND_ORIGINS`.

The public registration, daily walk-in, payment receipt and application-form APIs use the Node server. The admin page also supports staff-entered pending registrations and the registration review, seat validation, approval and rejection flow. Monthly subscription collection supports up to three payment parts per monthly bill, balance tracking, payment history, and review of uploaded UPI receipts. Deposit collection, return eligibility, refunds, adjustments, forfeitures and deposit history are wired to Node/MySQL. Renewal intent, due and expiry management, grace-period settings, the fee reminder queue, expense entry/edit/cancellation, member profile editing, membership status changes, seat/branch transfers, and full database/file backup and restore now use Node/MySQL. Restore requires `BACKUP_RESTORE_KEY` in the Node environment and creates a safety backup before replacing data. WhatsApp Cloud API templates, consent-aware automated notifications, renewal YES/NO replies, STOP opt-out, delivery callbacks, a message log, and the walk-in customer chat flow are included in v1.13.2. Staff can also open prefilled chats from member/registration records. Configure Meta credentials and the approved template in the Node host before sending; see the backend WhatsApp guide. Remaining admin sections still contain Apps Script operations that have not been ported to Node/MySQL and will report `METHOD_NOT_MIGRATED` until implemented.


## Accounting and Tally exports (v1.11.0)

Accounts & Reports now exports a double-entry accounting ledger CSV, TallyPrime voucher XML, and a Tally CSV worksheet for user-defined Excel import mapping. Subscription and daily walk-in fees are income; refundable deposit receipts are credited to Student Security Deposits; deposit returns debit that liability; operating expenses are debited to their expense category. Each export is limited to the selected report scope and date range. Unknown collection/payment modes are assigned to clearly named unspecified accounts for review.


## WhatsApp workflow map (v1.13.2)

Automated notifications are sent only to contacts with recorded WhatsApp opt-in. The public registration, walk-in, and payment upload forms include an optional consent checkbox. Staff can open prefilled click-to-chat messages for pending registrations and member profiles. Fee reminders and renewal-intent templates can be sent by staff from their respective screens.

For activation, webhook details, event coverage, and limits, see `WHATSAPP-INTEGRATION-GUIDE.md` in the backend package.

Inbound `Hi` now opens a branch selector, followed by branch-specific monthly/deposit fees, the ₹75 daily walk-in price, and buttons for enquiry, daily walk-in, or monthly subscription. Enquiries are saved in WhatsApp Centre; form links carry the chosen branch and preselect it.
