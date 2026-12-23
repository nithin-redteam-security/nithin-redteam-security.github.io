# Nithin Adith — Red Team & Offensive Security Portfolio

**🌐 Live: https://nithin-redteam-security.github.io/**

Interactive single-file portfolio (`index.html`) paired with runnable Node.js & browser-based security utilities in `projects/`, plus live full-stack apps.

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
4. **File Locker** — offline file encryption (AES-256-GCM, PBKDF2 600,000 rounds, Tamil/English)
   - Live: https://nithin-redteam-security.github.io/file-locker/
   - Source: https://github.com/nithin-redteam-security/file-locker
5. **DIGITAL FLOW** — Digital Activity & Data Flow Intelligence Platform (Next.js, React Flow, Gmail API)
   - Live: https://digital-flow-8as3.onrender.com
   - Source: https://github.com/nithin-redteam-security/digital-flow
6. **CiteNote AI** — source-grounded AI notebook with tappable citations (Node.js, Postgres, Gemini)
   - Live: https://citenote-ai.onrender.com
   - Source: https://github.com/nithin-redteam-security/citenote-ai

7. **VideoMind AI** — local-first multilingual video understanding (Next.js, FastAPI, Ollama, faster-whisper; zero paid AI APIs)
   - Source & local run guide: https://github.com/nithin-redteam-security/videomind-ai

## Local Preview

```bash
npx serve .
```
Or open `index.html` via any local static server.
