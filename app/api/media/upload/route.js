import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Media from "@/lib/models/Media";
import { uploadToR2 } from "@/lib/storage";

// Allowed file types with their MIME types and extensions
const ALLOWED_FILE_TYPES = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/gif": [".gif"],
  "image/webp": [".webp"],
  "image/svg+xml": [".svg"],
  "application/pdf": [".pdf"],
  "image/avif": [".avif"],
};

// Maximum file size: 10MB
const MAX_FILE_SIZE = 10 * 1024 * 1024;

// Validate file type by checking MIME type and extension
function validateFileType(file) {
  const mimeType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();

  // Check if MIME type is allowed
  if (!ALLOWED_FILE_TYPES[mimeType]) {
    return {
      valid: false,
      error: `File type '${mimeType}' is not allowed. Allowed types: images (JPEG, PNG, GIF, WebP, AVIF, SVG) and PDF.`,
    };
  }

  // Check if file extension matches the MIME type
  const allowedExtensions = ALLOWED_FILE_TYPES[mimeType];
  const hasValidExtension = allowedExtensions.some((ext) =>
    fileName.endsWith(ext)
  );

  if (!hasValidExtension) {
    return {
      valid: false,
      error: `File extension does not match the file type. Expected: ${allowedExtensions.join(
        ", "
      )}`,
    };
  }

  return { valid: true };
}

// Sanitize filename to prevent path traversal and special characters
function sanitizeFilename(filename) {
  // Remove path components
  let sanitized = filename.split(/[/\\]/).pop();

  // Remove null bytes
  sanitized = sanitized.replace(/\0/g, "");

  // Replace dangerous characters with underscores
  sanitized = sanitized.replace(/[^a-zA-Z0-9._-]/g, "_");

  // Prevent hidden files
  if (sanitized.startsWith(".")) {
    sanitized = "_" + sanitized.slice(1);
  }

  // Limit filename length
  if (sanitized.length > 200) {
    const ext = sanitized.slice(sanitized.lastIndexOf("."));
    sanitized = sanitized.slice(0, 200 - ext.length) + ext;
  }

  return sanitized || "unnamed_file";
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const folder = formData.get("folder") || "uploads";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          error: `File size exceeds maximum limit of ${
            MAX_FILE_SIZE / (1024 * 1024)
          }MB`,
        },
        { status: 400 }
      );
    }

    // Validate file type
    const typeValidation = validateFileType(file);
    if (!typeValidation.valid) {
      return NextResponse.json(
        { error: typeValidation.error },
        { status: 400 }
      );
    }

    // Sanitize filename
    const sanitizedFilename = sanitizeFilename(file.name);

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    let buffer = Buffer.from(bytes);

    // Optional: Optimize images (if sharp is available)
    let mimeType = file.type;
    try {
      if (
        file.type.startsWith("image/") &&
        file.type !== "image/gif" &&
        file.type !== "image/svg+xml"
      ) {
        const sharp = (await import("sharp")).default;

        // Preserve transparency for PNG and WebP
        if (file.type === "image/png") {
          buffer = await sharp(buffer)
            .resize(2000, 2000, { fit: "inside", withoutEnlargement: true })
            .png({ quality: 85, compressionLevel: 9 })
            .toBuffer();
          mimeType = "image/png";
        } else if (file.type === "image/webp") {
          buffer = await sharp(buffer)
            .resize(2000, 2000, { fit: "inside", withoutEnlargement: true })
            .webp({ quality: 85 })
            .toBuffer();
          mimeType = "image/webp";
        } else {
          // Convert other formats (JPEG, AVIF) to JPEG
          buffer = await sharp(buffer)
            .resize(2000, 2000, { fit: "inside", withoutEnlargement: true })
            .jpeg({ quality: 85 })
            .toBuffer();
          mimeType = "image/jpeg";
        }
      }
    } catch (e) {
      // Sharp not available, use original buffer
      console.log("Image optimization skipped:", e.message);
    }

    // Upload to Cloudflare R2
    const result = await uploadToR2(
      buffer,
      sanitizedFilename,
      mimeType,
      folder
    );

    // Save to database
    await dbConnect();

    const media = await Media.create({
      filename: sanitizedFilename,
      url: result.url,
      s3Key: result.key,
      mimeType: result.mimeType,
      size: result.size,
      uploadedBy: session.user.id,
    });

    return NextResponse.json(
      {
        id: media._id,
        url: media.url,
        filename: media.filename,
        size: media.size,
        mimeType: media.mimeType,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload file" },
      { status: 500 }
    );
  }
}
