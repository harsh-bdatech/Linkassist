// test-r2.js - Test Cloudflare R2 connection
import { S3Client, PutObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { config } from "dotenv";

// Load environment variables from project root
config({ path: '../.env.local' });

const r2Client = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

async function testR2() {
  console.log("🔧 Testing Cloudflare R2 connection...\n");
  
  // Check env vars
  if (!process.env.CLOUDFLARE_ACCOUNT_ID) {
    console.error("❌ Missing CLOUDFLARE_ACCOUNT_ID in .env.local");
    return;
  }
  if (!process.env.CLOUDFLARE_R2_BUCKET_NAME) {
    console.error("❌ Missing CLOUDFLARE_R2_BUCKET_NAME in .env.local");
    return;
  }
  
  console.log("📦 Bucket:", process.env.CLOUDFLARE_R2_BUCKET_NAME);
  console.log("🌐 Endpoint:", `https://${process.env.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`);
  console.log("");

  try {
    // Test 1: Upload a file
    console.log("1️⃣ Testing upload...");
    await r2Client.send(new PutObjectCommand({
      Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
      Key: "test.txt",
      Body: "Hello from LinkAssist! " + new Date().toISOString(),
      ContentType: "text/plain",
    }));
    console.log("   ✅ Upload successful!");

    // Test 2: List files
    console.log("2️⃣ Testing list...");
    const list = await r2Client.send(new ListObjectsV2Command({
      Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    }));
    console.log("   ✅ Files in bucket:", list.Contents?.length || 0);
    
    if (list.Contents?.length > 0) {
      console.log("   Files:", list.Contents.map(f => f.Key).join(", "));
    }

    // Test 3: Public URL
    console.log("3️⃣ Public URL:");
    console.log(`   ${process.env.CLOUDFLARE_R2_PUBLIC_URL}/test.txt`);
    console.log("\n🎉 All tests passed! R2 is working correctly.");

  } catch (error) {
    console.error("\n❌ Error:", error.message);
    if (error.name === "CredentialsProviderError") {
      console.error("   Check your R2 access key and secret in .env.local");
    }
  }
}

testR2();