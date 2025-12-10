import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Redirect from "@/lib/models/Redirect";

// GET - Get all active redirects (for proxy.js)
export async function GET() {
  try {
    await dbConnect();
    
    const redirects = await Redirect.find({ active: true })
      .select('from to type')
      .lean();
    
    return NextResponse.json({ 
      redirects,
      count: redirects.length 
    });
  } catch (error) {
    console.error("Error fetching active redirects:", error);
    return NextResponse.json(
      { error: "Failed to fetch redirects", redirects: [] },
      { status: 500 }
    );
  }
}
