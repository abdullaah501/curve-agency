import { NextResponse } from "next/server";
import connectToDatabase from "@/app/libs/connectToDb";
import { Page } from "@/app/models/Page";

export async function GET() {
  await connectToDatabase();
  
  try {
    const res = await Page.findOne({}).lean();
    
    if (res) {
      return NextResponse.json({ success: true, data: res });
    } else {
      return NextResponse.json({ success: false, message: "No data found" });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message || "Failed to get data" });
  }

}