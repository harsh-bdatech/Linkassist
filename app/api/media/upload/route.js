import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Media from "@/lib/models/Media";
import { uploadToR2 } from "@/lib/storage";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const folder = formData.get("folder") || "uploads";
    
    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    let buffer = Buffer.from(bytes);
    
    // Optional: Optimize images (if sharp is available)
    let mimeType = file.type;
    try {
      if (file.type.startsWith('image/') && file.type !== 'image/gif' && file.type !== 'image/svg+xml') {
        const sharp = (await import('sharp')).default;
        buffer = await sharp(buffer)
          .resize(2000, 2000, { fit: 'inside', withoutEnlargement: true })
          .jpeg({ quality: 85 })
          .toBuffer();
        mimeType = 'image/jpeg';
      }
    } catch (e) {
      // Sharp not available, use original buffer
      console.log("Image optimization skipped:", e.message);
    }

    // Upload to Cloudflare R2
    const result = await uploadToR2(buffer, file.name, mimeType, folder);

    // Save to database
    await dbConnect();
    
    const media = await Media.create({
      filename: file.name,
      url: result.url,
      s3Key: result.key,
      mimeType: result.mimeType,
      size: result.size,
      uploadedBy: session.user.id,
    });

    return NextResponse.json({
      id: media._id,
      url: media.url,
      filename: media.filename,
      size: media.size,
      mimeType: media.mimeType,
    }, { status: 201 });
    
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload file" },
      { status: 500 }
    );
  }
}
