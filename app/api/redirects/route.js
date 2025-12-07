import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Redirect from "@/lib/models/Redirect";

// GET all redirects
export async function GET() {
  try {
    await dbConnect();
    const redirects = await Redirect.find().sort({ createdAt: -1 });
    return NextResponse.json(redirects);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch redirects" }, { status: 500 });
  }
}

// POST create redirect
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const data = await request.json();
    
    const redirect = await Redirect.create(data);
    return NextResponse.json(redirect, { status: 201 });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ error: "Redirect from this URL already exists" }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create redirect" }, { status: 500 });
  }
}
