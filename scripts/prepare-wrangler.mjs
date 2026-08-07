import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const configPath = new URL("../dist/server/wrangler.json", import.meta.url);
const config = JSON.parse(readFileSync(configPath, "utf8"));

config.workers_dev = false;
config.preview_urls = false;

const d1DatabaseId =
  process.env.D1_DATABASE_ID?.trim() ||
  readOptionalJson(resolve(process.cwd(), ".openai/d1.json"))?.database_id;

if (Array.isArray(config.d1_databases) && config.d1_databases.length > 0) {
  if (d1DatabaseId) {
    for (const binding of config.d1_databases) {
      binding.database_name = "chiprank";
      binding.database_id = d1DatabaseId;
    }
    console.log(`Prepared wrangler D1 binding: chiprank (${d1DatabaseId})`);
  } else {
    console.warn(
      "Prepared wrangler config without a real D1 database_id. Set D1_DATABASE_ID or create .openai/d1.json before production deploy.",
    );
  }
}

writeFileSync(configPath, `${JSON.stringify(config)}\n`);
console.log("Prepared wrangler config: workers_dev=false, preview_urls=false");

function readOptionalJson(path) {
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return null;
  }
}
