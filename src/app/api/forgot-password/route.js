import { NextResponse } from "next/server";
import db from "../../../lib/db";

export async function POST(req) {
  try {
    const body = await req.json();

    const { email } = body;

    // FIND USER
    const [users] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // GENERATE 5 DIGIT CODE
    const code = Math.floor(
      10000 + Math.random() * 90000
    ).toString();

    // EXPIRY TIME (5 MINUTES)
    const expiry =
      Date.now() + 5 * 60 * 1000;

    // SAVE IN DATABASE
    await db.query(
      `
      UPDATE users
      SET reset_code = ?, reset_code_expiry = ?
      WHERE email = ?
      `,
      [code, expiry, email]
    );

    return NextResponse.json({
      message: "Code generated",
      code,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}