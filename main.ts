// MakeFun entry: copies the live X post record to the output directory.
// Node 22+, standard library only. Deterministic: no network, no clock,
// no randomness. The same POST.json input always produces the same output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail(`${sourcePath} is not valid JSON`);
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POST.json must be a JSON object");
}

const url = (parsed as Record<string, unknown>).url;
if (typeof url !== "string" || url.length === 0) {
  fail('POST.json must contain a non-empty string field "url"');
}

// Accept x.com and twitter.com, with optional www. or mobile. subdomain.
// Handle: 1-15 word characters. Status id: digits only. Nothing after it
// except an optional trailing slash.
const postUrlPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/[0-9]+\/?$/;

if (!postUrlPattern.test(url)) {
  fail(`url is not a valid X post URL: ${url}`);
}

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
} catch {
  fail(`cannot write ${targetPath}`);
}

console.log(`wrote ${targetPath}`);
