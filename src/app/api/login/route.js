import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import db from "../../../lib/db";

import { createAccessToken } from "../../../lib/auth";

export async function POST(req) {

  try {

    const body = await req.json();

    const { email, password } = body;

    // FIND USER
    const [users] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    // USER NOT FOUND
    if (users.length === 0) {

      return NextResponse.json(
        {
          message: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    const user = users[0];

    // CHECK PASSWORD
    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    // WRONG PASSWORD
    if (!isMatch) {

      return NextResponse.json(
        {
          message: "Wrong password",
        },
        {
          status: 400,
        }
      );
    }

    // CREATE TOKEN
    const accessToken =
      createAccessToken(user);

    // RESPONSE
    const response =
      NextResponse.json({

        message: "Login Success",

        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          picture: user.picture,
        },
      });

    // SAVE TOKEN IN COOKIE
    response.cookies.set({

      name: "accessToken",

      value: accessToken,

      httpOnly: true,

      secure:
        process.env.NODE_ENV ===
        "production",

      sameSite: "strict",

      path: "/",

      maxAge: 60 * 5,
    });
    return response;

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        message: "Server Error",
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}