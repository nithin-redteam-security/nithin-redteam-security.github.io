# Nithin Adith — Red Team & Offensive Security Portfolio

Interactive single-file portfolio (`index.html`) paired with 3 runnable Node.js & browser-based security utilities in `projects/`.

## Live Security Tools (`projects/`)

1. **HeaderAudit CLI** — `projects/header-audit.html` / `projects/header-audit.js`
   - Audits HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and server banners.
   - CLI: `node projects/header-audit.js https://example.com --json`
2. **JWT-Inspector** — `projects/jwt-inspector.html` / `projects/jwt-inspector.js`
   - Offline JWT decoder & claim analyzer flagging `alg:none`, missing `exp`/`aud`/`iss`, and expired tokens.
   - CLI: `node projects/jwt-inspector.js <jwt-token>`
3. **ScopeDiff** — `projects/scope-diff.html` / `projects/scope-diff.js`
   - Authorised DNS (`A`, `AAAA`, `MX`, `NS`, `TXT`) baseline snapshot & diff tracker.
   - CLI: `node projects/scope-diff.js example.com baseline.json`

## Local Preview

```bash
npx serve .
```
Or open `index.html` via any local static server.
