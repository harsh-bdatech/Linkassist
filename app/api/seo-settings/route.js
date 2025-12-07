import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Settings from "@/lib/models/Settings";

// GET settings
export async function GET() {
  try {
    await dbConnect();
    
    let settings = await Settings.findOne();
    
    // Create default settings if none exist
    if (!settings) {
      settings = await Settings.create({
        siteName: "LinkAssist",
        titleSeparator: "|",
        titleFormat: "PageTitle | SiteName",
      });
    }
    
    return NextResponse.json(settings);
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch settings" },
      { status: 500 }
    );
  }
}

// POST update settings
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    
    const data = await request.json();
    
    let settings = await Settings.findOne();
    
    if (settings) {
      // Update existing
      settings = await Settings.findByIdAndUpdate(
        settings._id,
        { ...data, updatedAt: new Date() },
        { new: true }
      );
    } else {
      // Create new
      settings = await Settings.create(data);
    }
    
    return NextResponse.json(settings);
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 }
    );
  }
}
