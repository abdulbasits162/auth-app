import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "../../../lib/db";

export async function POST(req) {
  try {

    const body = await req.json();

    const {
      email,
      code,
      newPassword,
    } = body;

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

    const user = users[0];

    // CHECK CODE
    if (user.reset_code !== code) {
      return NextResponse.json(
        { message: "Invalid code" },
        { status: 400 }
      );
    }

    // CHECK EXPIRY
    if (
      Date.now() >
      Number(user.reset_code_expiry)
    ) {
      return NextResponse.json(
        { message: "Code expired" },
        { status: 400 }
      );
    }

    // HASH NEW PASSWORD
    const hashedPassword =
      await bcrypt.hash(newPassword, 10);

    // UPDATE PASSWORD
    await db.query(
      `
      UPDATE users
      SET password = ?,
      reset_code = NULL,
      reset_code_expiry = NULL
      WHERE email = ?
      `,
      [hashedPassword, email]
    );

    return NextResponse.json({
      message:
        "Password updated successfully",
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