#!/usr/bin/env node
/**
 * ScopeDiff — Authorised DNS & Attack-Surface Snapshot Differ
 * Author: Nithin Adith (https://github.com/nithin-redteam-security)
 * Usage: node scope-diff.js <domain> [baseline.json]
 */
const dns = require("dns").promises;
const fs = require("fs");
const path = require("path");

async function safeResolve(fn, domain) {
  try {
    return await fn(domain);
  } catch {
    return [];
  }
}

async function snapshot(domain) {
  const [a, aaaa, mx, ns, txt] = await Promise.all([
    safeResolve(dns.resolve4, domain),
    safeResolve(dns.resolve6, domain),
    safeResolve(dns.resolveMx, domain).then((r) => r.map((x) => `${x.priority}:${x.exchange}`)),
    safeResolve(dns.resolveNs, domain),
    safeResolve(dns.resolveTxt, domain).then((r) => r.map((x) => x.join("")))
  ]);
  return {
    domain,
    timestamp: new Date().toISOString(),
    records: { A: a.sort(), AAAA: aaaa.sort(), MX: mx.sort(), NS: ns.sort(), TXT: txt.sort() }
  };
}

function diffRecords(prev, curr) {
  const changes = [];
  for (const type of Object.keys(curr.records)) {
    const oldSet = new Set(prev.records[type] || []);
    const newSet = new Set(curr.records[type] || []);
    for (const val of newSet) if (!oldSet.has(val)) changes.push({ type, change: "ADDED", value: val });
    for (const val of oldSet) if (!newSet.has(val)) changes.push({ type, change: "REMOVED", value: val });
  }
  return changes;
}

async function main() {
  const args = process.argv.slice(2);
  if (!args[0] || args.includes("--help") || args.includes("-h")) {
    console.log("Usage: node scope-diff.js <domain> [baseline.json]");
    process.exit(0);
  }
  const domain = args[0];
  const outFile = args[1] ? path.resolve(args[1]) : path.resolve(`${domain}.baseline.json`);
  const current = await snapshot(domain);

  if (fs.existsSync(outFile)) {
    const previous = JSON.parse(fs.readFileSync(outFile, "utf8"));
    const diffs = diffRecords(previous, current);
    console.log(`\n[ScopeDiff] ${domain} vs ${path.basename(outFile)}`);
    if (!diffs.length) {
      console.log("  No DNS surface changes detected.");
    } else {
      diffs.forEach((d) => console.log(`  [${d.change}] ${d.type}: ${d.value}`));
    }
  } else {
    console.log(`\n[ScopeDiff] Created initial baseline: ${path.basename(outFile)}`);
    console.log(JSON.stringify(current.records, null, 2));
  }
  fs.writeFileSync(outFile, JSON.stringify(current, null, 2));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
