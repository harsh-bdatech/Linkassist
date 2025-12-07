/**
 * Cloudflare R2 Storage Helper
 * 
 * Using R2 instead of AWS S3 for:
 * - Zero egress fees
 * - Fast CDN with PoPs in India (Mumbai, Delhi)
 * - S3-compatible API
 * - Built-in edge caching
 */

import { S3Client, PutObjectCommand, DeleteObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";

// Initialize R2 client (S3-compatible)
const r2Client = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const BUCKET_NAME = process.env.CLOUDFLARE_R2_BUCKET_NAME;
const PUBLIC_URL = process.env.CLOUDFLARE_R2_PUBLIC_URL;

/**
 * Upload a file to Cloudflare R2
 * @param {Buffer} buffer - File buffer
 * @param {string} filename - Original filename
 * @param {string} mimeType - File MIME type
 * @param {string} folder - Target folder in bucket
 * @returns {Promise<{url: string, key: string, size: number}>}
 */
export async function uploadToR2(buffer, filename, mimeType, folder = 'uploads') {
  // Generate unique filename with timestamp
  const timestamp = Date.now();
  const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '-');
  const key = `${folder}/${timestamp}-${sanitizedFilename}`;
  
  // Upload to R2
  await r2Client.send(new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: mimeType,
    CacheControl: 'public, max-age=31536000', // Cache for 1 year
  }));
  
  return {
    url: `${PUBLIC_URL}/${key}`,
    key: key,
    size: buffer.length,
    mimeType: mimeType,
  };
}

/**
 * Delete a file from Cloudflare R2
 * @param {string} key - The file key to delete
 */
export async function deleteFromR2(key) {
  await r2Client.send(new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
  }));
}

/**
 * List files in Cloudflare R2
 * @param {string} prefix - Optional prefix to filter files
 * @param {number} maxKeys - Maximum number of files to return
 */
export async function listFilesInR2(prefix = '', maxKeys = 100) {
  const response = await r2Client.send(new ListObjectsV2Command({
    Bucket: BUCKET_NAME,
    Prefix: prefix,
    MaxKeys: maxKeys,
  }));
  
  return response.Contents?.map(item => ({
    key: item.Key,
    url: `${PUBLIC_URL}/${item.Key}`,
    size: item.Size,
    lastModified: item.LastModified,
  })) || [];
}

/**
 * Get public URL for a file key
 * @param {string} key - The file key
 * @returns {string} - Public URL
 */
export function getPublicUrl(key) {
  return `${PUBLIC_URL}/${key}`;
}
