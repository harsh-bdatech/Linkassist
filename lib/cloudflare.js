export async function purgeCloudflareUrls(urls = []) {
  const zoneId = process.env.CLOUDFLARE_ZONE_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!zoneId || !apiToken) {
    console.warn(
      "Cloudflare zone ID or API token not provided; skipping purge"
    );
    return { success: false, reason: "missing_credentials" };
  }

  try {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ files: urls }),
      }
    );

    const data = await res.json();
    if (!data.success) {
      console.warn("Cloudflare purge failed:", data);
      return { success: false, data };
    }

    console.log("Cloudflare purge successful for:", urls);
    return { success: true, data };
  } catch (err) {
    console.error("Cloudflare purge error:", err);
    return { success: false, reason: err.message };
  }
}
