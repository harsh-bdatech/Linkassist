import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Redirect from "@/lib/models/Redirect";

// PUT update redirect
export async function PUT(request, { params }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { id } = await params;
    const data = await request.json();
    
    const redirect = await Redirect.findByIdAndUpdate(id, data, { new: true });
    if (!redirect) {
      return NextResponse.json({ error: "Redirect not found" }, { status: 404 });
    }
    
    return NextResponse.json(redirect);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update redirect" }, { status: 500 });
  }
}

// DELETE redirect
export async function DELETE(request, { params }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { id } = await params;
    
    await Redirect.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete redirect" }, { status: 500 });
  }
}
