import { NextResponse } from "next/server";
import User from "@/app/models/User";
import connectToDatabase from "@/app/libs/connectToDb";
import { generateToken } from "@/app/libs/auth";

export async function POST(req) {
  await connectToDatabase();
  
  const { username, password } = await req.json();

  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password))) {
    return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
  }

  const token = generateToken({ username: user.username });

  const response = NextResponse.json({ success: true, token });

  // Set HttpOnly cookie
  response.cookies.set("authToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 1000, // 1 hour
    path: "/dashboard",
  });

  return response;
}