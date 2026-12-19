#!/usr/bin/env node
/**
 * JWT-Inspector — Offline JWT Token & Claim Security Analyzer
 * Author: Nithin Adith (https://github.com/nithin-redteam-security)
 * Usage: node jwt-inspector.js <jwt-token>
 */
function b64UrlDecode(str) {
  const pad = "=".repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(Buffer.from(b64, "base64").toString("utf8"));
}

function inspectJwt(token) {
  const parts = token.trim().split(".");
  if (parts.length !== 3) {
    console.error("Invalid JWT format (expected 3 dot-separated parts).");
    process.exit(1);
  }
  const header = b64UrlDecode(parts[0]);
  const payload = b64UrlDecode(parts[1]);
  const findings = [];

  if (!header.alg || header.alg.toLowerCase() === "none") {
    findings.push("CRITICAL: Unsecured algorithm ('none') detected.");
  }
  if (header.alg === "HS256" && !header.kid) {
    findings.push("INFO: HS256 symmetric signing without key ID ('kid').");
  }
  if (!payload.exp) {
    findings.push("HIGH: Missing expiration ('exp') claim — token never expires.");
  } else if (payload.exp * 1000 < Date.now()) {
    findings.push("INFO: Token is already expired.");
  }
  if (!payload.aud) findings.push("MEDIUM: Missing audience ('aud') claim.");
  if (!payload.iss) findings.push("LOW: Missing issuer ('iss') claim.");

  console.log("\n[JWT-Inspector]");
  console.log("Header :", JSON.stringify(header));
  console.log("Payload:", JSON.stringify(payload));
  console.log("Findings:");
  if (!findings.length) {
    console.log("  [OK] No common structural/claim issues found.");
  } else {
    findings.forEach((f) => console.log(`  - ${f}`));
  }
}

const token = process.argv[2];
if (!token || token === "--help" || token === "-h") {
  console.log("Usage: node jwt-inspector.js <jwt-token>");
  process.exit(0);
}
inspectJwt(token);
