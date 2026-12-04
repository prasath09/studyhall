# Studyhall GitHub Pages frontend

Upload these files to the root of the GitHub Pages repository:

- `index.html` — admin interface
- `register.html` — public student registration
- `daily.html` — public daily walk-in form
- `payment-upload.html` — public payment receipt upload
- `application.html` — printable application page (`?memberId=...`)
- `api-config.js` and `api-client.js` — API connection and Apps Script call bridge

Before publishing, set the actual GoDaddy API URL in `api-config.js`. The Node API must allow the GitHub Pages origin in `FRONTEND_ORIGINS`.

The public registration, daily walk-in, payment receipt and application-form APIs match the current Node server foundation. The admin page still contains Apps Script operations that have not yet been ported to Node/MySQL. Those admin sections will report `METHOD_NOT_MIGRATED` until their server endpoints are completed. Do not use this as the live admin replacement yet.
