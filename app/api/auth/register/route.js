import connectToDatabase from "@/app/libs/connectToDb";
import User from "@/app/models/User";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectToDatabase();
  const { username, password } = await req.json();

  if (!username || !password) {
    return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
  }

  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return NextResponse.json({ success: false, message: "Username already exists" }, { status: 400 });
  }

  const newUser = new User({ username, password });
  await newUser.save();

  return NextResponse.json({ success: true, message: "User registered successfully" });
}
