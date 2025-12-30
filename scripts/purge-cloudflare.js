import { config } from "dotenv";
config({ path: ".env.local" });
import { purgeCloudflareUrls } from "../lib/cloudflare.js";

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Usage: node scripts/purge-cloudflare.js <url1> <url2> ...");
  process.exit(1);
}

(async () => {
  const res = await purgeCloudflareUrls(args);
  console.log(res);
})();
