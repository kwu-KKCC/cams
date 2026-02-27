import { auth } from "@convex-dev/auth/server";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Allow auth routes
  if (pathname.startsWith("/login") || pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  // Check for auth
  const token = request.cookies.get("convex-auth")?.value;

  // If trying to access protected routes without auth, redirect to login
  if (pathname.startsWith("/appointments") || pathname.startsWith("/patients") ||
      pathname.startsWith("/schedule") || pathname.startsWith("/billing")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
