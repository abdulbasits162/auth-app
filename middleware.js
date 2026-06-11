import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req) {

  const token =
    req.cookies.get("accessToken")
      ?.value;

  const pathname =
    req.nextUrl.pathname;

  // DASHBOARD PROTECTION

  if (
    pathname.startsWith(
      "/dashboard"
    )
  ) {

    if (!token) {

      return NextResponse.redirect(
        new URL("/login", req.url)
      );
    }

    try {

      jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      return NextResponse.next();

    } catch {

      const response =
        NextResponse.redirect(
          new URL("/login", req.url)
        );

      response.cookies.delete(
        "accessToken"
      );

      return response;
    }
  }

  // LOGIN PAGE PROTECTION

  if (
    pathname === "/login"
  ) {

    if (!token) {
      return NextResponse.next();
    }

    try {

      jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard",
          req.url
        )
      );

    } catch {

      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
  ],
};