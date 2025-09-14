import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = req.cookies.get("authToken");

  if (!token) {
    return NextResponse.redirect(new URL("/auth/login?redirected=true?message=token not found", req.url));
  }  

  try {
    const verifyResponse = await fetch(`${req.nextUrl.origin}/api/auth/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
  
    const verifyData = await verifyResponse.json();
  
    console.log("verifyData", verifyData);
    
  
    if (!verifyData.success) {
      return NextResponse.redirect(new URL(`/auth/login?redirected=true&message=${verifyData.message || "Error verifying token"}`, req.url));
    }
  } catch (error) {
    console.error("Error verifying token:", error);
    return NextResponse.redirect(new URL(`/auth/login?redirected=true&message=${error.message || "Error verifying token"}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/dashboard/:path*",
};
