# Deploying the Cloudflare Worker (Edge Cache)

This repository includes an example Cloudflare Worker at `cloudflare/worker.js` that:
- Caches `/blog` pages by normalized `page` and `category` query params (s-maxage=300)
- Caches `/blog/<slug>` pages by path (s-maxage=600)
- Uses `stale-while-revalidate` for fast responses while background revalidation happens

## How to deploy
1. Install Wrangler (Cloudflare CLI)
   ```bash
   npm install -g wrangler
   ```
2. Create `wrangler.toml` in this directory or your worker project and set the `account_id` and name.
3. Publish the worker:
   ```bash
   wrangler publish cloudflare/worker.js --name linkassist-blog-cache
   ```

## Purging from the server
The app now calls a purge helper after posts are created/updated/deleted or when the featured post changes. The helper uses `CLOUDFLARE_ZONE_ID` and `CLOUDFLARE_API_TOKEN` environment variables. Example:

```bash
CLOUDFLARE_ZONE_ID=... CLOUDFLARE_API_TOKEN=... npm run purge-cloudflare -- https://linkassist.ai/blog
```

## Notes
- Ensure the Worker route matches your domain (e.g., `https://linkassist.ai/*`) or configure routes in Cloudflare dashboard.
- Use `s-maxage` to control edge TTL and `stale-while-revalidate` to serve stale content while fetching fresh content from origin.
- For advanced invalidation, consider tag-based purge (Enterprise) or a worker-backed invalidation strategy to keep edge cache warm.
