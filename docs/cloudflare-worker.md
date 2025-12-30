# Cloudflare Worker & Purge Integration

This project includes a small Cloudflare purge helper and integration points to clear the blog listing and post pages when content changes.

## Env variables
- `CLOUDFLARE_ZONE_ID` — your Cloudflare zone ID
- `CLOUDFLARE_API_TOKEN` — a token with `Cache Purge` permission for the zone
- `NEXT_PUBLIC_SITE_URL` — site origin used to build absolute URLs to purge

## Files added
- `lib/cloudflare.js` — helper function `purgeCloudflareUrls(urls)` that calls the Cloudflare purge API.
- `scripts/purge-cloudflare.js` — small CLI script to purge URLs manually: `npm run purge-cloudflare -- https://linkassist.ai/blog`

## Automatic purge integration
The API routes that create, update, delete or change featured posts now call the purge helper in a fire-and-forget manner so the cache is invalidated after content changes:
- `app/api/posts/route.js` (POST)
- `app/api/posts/[id]/route.js` (PUT, DELETE)
- `app/api/posts/featured/route.js` (POST, DELETE)

## Cloudflare Worker (optional)
For more advanced caching at the edge (normalize query params, per-page keys, etc), consider deploying a Cloudflare Worker. Example Worker script is available in the doc and can be added to the `cloudflare/` directory.

## Manual purge example
```bash
npm run purge-cloudflare -- https://linkassist.ai/blog https://linkassist.ai/blog?page=1
```

## Notes
- The purge operations are skipped if `CLOUDFLARE_ZONE_ID` or `CLOUDFLARE_API_TOKEN` are not set (this avoids throwing errors in environments without Cloudflare credentials).
- Purging is done asynchronously and doesn't block the API response.
