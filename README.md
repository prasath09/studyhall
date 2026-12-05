# Studyhall GitHub Pages frontend

Upload these files to the root of the GitHub Pages repository:

- `index.html` — admin interface
- `register.html` — public student registration
- `daily.html` — public daily walk-in form
- `payment-upload.html` — public payment receipt upload
- `application.html` — printable application page (`?memberId=...`)
- `api-config.js` and `api-client.js` — API connection and Apps Script call bridge

`api-config.js` is set to the API base URL supplied for this release. The Node API must allow the GitHub Pages origin in `FRONTEND_ORIGINS`.

The public registration, daily walk-in, payment receipt and application-form APIs use the Node server. The admin page also supports staff-entered pending registrations and the registration review, seat validation, approval and rejection flow. Monthly subscription collection supports up to three payment parts per monthly bill, balance tracking, payment history, and review of uploaded UPI receipts. Deposit collection, return eligibility, refunds, adjustments, forfeitures and deposit history are wired to Node/MySQL. Renewal intent, due and expiry management, grace-period settings, the fee reminder queue, expense entry/edit/cancellation, member profile editing, membership status changes, seat/branch transfers, and full database/file backup and restore now use Node/MySQL. Restore requires `BACKUP_RESTORE_KEY` in the Node environment and creates a safety backup before replacing data. WhatsApp reminders open a prefilled message for staff to send; student replies must be recorded manually until an inbound WhatsApp Business webhook is connected. Remaining admin sections still contain Apps Script operations that have not been ported to Node/MySQL and will report `METHOD_NOT_MIGRATED` until implemented.


## Accounting and Tally exports (v1.11.0)

Accounts & Reports now exports a double-entry accounting ledger CSV, TallyPrime voucher XML, and a Tally CSV worksheet for user-defined Excel import mapping. Subscription and daily walk-in fees are income; refundable deposit receipts are credited to Student Security Deposits; deposit returns debit that liability; operating expenses are debited to their expense category. Each export is limited to the selected report scope and date range. Unknown collection/payment modes are assigned to clearly named unspecified accounts for review.
