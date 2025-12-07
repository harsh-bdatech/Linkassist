import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Media from "@/lib/models/Media";

// GET all media
export async function GET() {
  try {
    await dbConnect();
    
    const media = await Media.find()
      .sort({ createdAt: -1 })
      .limit(100);
    
    return NextResponse.json(media);
  } catch (error) {
    console.error("Error fetching media:", error);
    return NextResponse.json(
      { error: "Failed to fetch media" },
      { status: 500 }
    );
  }
}
