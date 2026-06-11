import { NextResponse } from "next/server";

import { cookies } from "next/headers";

import jwt from "jsonwebtoken";

export async function GET() {

  const cookieStore =
    await cookies();

  const token =
    cookieStore.get(
      "accessToken"
    )?.value;

  if (!token) {

    return NextResponse.json(
      {
        message:
          "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }

  try {

    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );

    return NextResponse.json(
      decoded
    );

  } catch {

    return NextResponse.json(
      {
        message:
          "Token Expired",
      },
      {
        status: 401,
      }
    );
  }
}