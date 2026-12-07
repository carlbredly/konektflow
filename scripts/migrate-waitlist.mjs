import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";

function loadEnvLocal() {
  const raw = readFileSync(".env.local", "utf8");
  const env = {};

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index === -1) continue;
    const key = trimmed.slice(0, index);
    let value = trimmed.slice(index + 1);
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }

  return env;
}

const env = loadEnvLocal();
const databaseUrl = env.DATABASE_URL;

if (!databaseUrl) {
  console.error("MISSING_DATABASE_URL");
  process.exit(1);
}

const sql = neon(databaseUrl);

await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto`;
await sql`
  CREATE TABLE IF NOT EXISTS waitlist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    source TEXT NOT NULL DEFAULT 'landing'
  )
`;
await sql`
  CREATE INDEX IF NOT EXISTS waitlist_created_at_idx
  ON waitlist (created_at DESC)
`;

const rows = await sql`SELECT to_regclass('public.waitlist') AS table_name`;
console.log("OK", rows[0]?.table_name);
