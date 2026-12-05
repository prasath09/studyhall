# Studyhall GitHub Pages frontend

Upload these files to the root of the GitHub Pages repository:

- `index.html` — admin interface
- `register.html` — public student registration
- `daily.html` — public daily walk-in form
- `payment-upload.html` — public payment receipt upload
- `application.html` — printable application page (`?memberId=...`)
- `api-config.js` and `api-client.js` — API connection and Apps Script call bridge

Before publishing, set the actual GoDaddy API URL in `api-config.js`. The Node API must allow the GitHub Pages origin in `FRONTEND_ORIGINS`.

The public registration, daily walk-in, payment receipt and application-form APIs use the Node server. The admin page also supports staff-entered pending registrations and the registration review, seat validation, approval and rejection flow. Remaining admin sections still contain Apps Script operations that have not been ported to Node/MySQL and will report `METHOD_NOT_MIGRATED` until implemented.
