import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Media from "@/lib/models/Media";
import { deleteFromR2 } from "@/lib/storage";

// GET single media item
export async function GET(request, { params }) {
  try {
    await dbConnect();
    
    const { id } = await params;
    const media = await Media.findById(id);
    
    if (!media) {
      return NextResponse.json(
        { error: "Media not found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json(media);
  } catch (error) {
    console.error("Error fetching media:", error);
    return NextResponse.json(
      { error: "Failed to fetch media" },
      { status: 500 }
    );
  }
}

// DELETE media item
export async function DELETE(request, { params }) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    
    const { id } = await params;
    const media = await Media.findById(id);
    
    if (!media) {
      return NextResponse.json(
        { error: "Media not found" },
        { status: 404 }
      );
    }
    
    // Delete from R2/S3 storage
    if (media.s3Key) {
      try {
        await deleteFromR2(media.s3Key);
      } catch (storageError) {
        console.error("Failed to delete from storage:", storageError);
        // Continue with DB deletion even if storage deletion fails
      }
    }
    
    // Delete from database
    await Media.findByIdAndDelete(id);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting media:", error);
    return NextResponse.json(
      { error: "Failed to delete media" },
      { status: 500 }
    );
  }
}
