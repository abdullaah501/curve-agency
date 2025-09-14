import { verifyToken } from "@/app/libs/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { token } = await req.json();

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 });
    }

    const decoded = verifyToken(token);

    if (!decoded.success) {
      return NextResponse.json({ success: false, message: decoded.message || "Invalid or expired token", data: decoded.user }, { status: 401 });
    }

    return NextResponse.json({ success: true, user: decoded });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Invalid or expired token" }, { status: 401 });
  }
}
