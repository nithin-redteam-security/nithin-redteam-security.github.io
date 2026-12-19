#!/usr/bin/env node
/**
 * HeaderAudit CLI — HTTP Security Header & Server Banner Auditor
 * Author: Nithin Adith (https://github.com/nithin-redteam-security)
 * Usage: node header-audit.js https://example.com [--json]
 */
const http = require("http");
const https = require("https");

const REQUIRED_HEADERS = [
  "strict-transport-security",
  "content-security-policy",
  "x-frame-options",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy"
];

function auditUrl(targetUrl, asJson) {
  let parsed;
  try {
    parsed = new URL(targetUrl);
  } catch {
    console.error("Invalid URL. Example: node header-audit.js https://example.com");
    process.exit(1);
  }

  const client = parsed.protocol === "https:" ? https : http;
  const req = client.request(parsed, { method: "HEAD", timeout: 8000 }, (res) => {
    const headers = res.headers;
    const missing = REQUIRED_HEADERS.filter((h) => !headers[h]);
    const present = REQUIRED_HEADERS.filter((h) => Boolean(headers[h]));
    const banner = headers["server"] || headers["x-powered-by"] || null;

    const report = {
      target: targetUrl,
      statusCode: res.statusCode,
      present,
      missing,
      serverBanner: banner,
      score: `${present.length}/${REQUIRED_HEADERS.length}`
    };

    if (asJson) {
      console.log(JSON.stringify(report, null, 2));
      return;
    }

    console.log(`\n[HeaderAudit] Target: ${report.target} (HTTP ${report.statusCode})`);
    console.log(`Score: ${report.score}`);
    present.forEach((h) => console.log(`  [OK]      ${h}: ${headers[h]}`));
    missing.forEach((h) => console.log(`  [MISSING] ${h}`));
    if (banner) {
      console.log(`  [WARN]    Banner disclosed: ${banner}`);
    }
  });

  req.on("error", (err) => {
    console.error(`Request failed: ${err.message}`);
    process.exit(1);
  });
  req.on("timeout", () => {
    req.destroy(new Error("Request timed out"));
  });
  req.end();
}

const args = process.argv.slice(2);
if (!args[0] || args.includes("--help") || args.includes("-h")) {
  console.log("Usage: node header-audit.js <url> [--json]");
  process.exit(0);
}
auditUrl(args[0], args.includes("--json"));
