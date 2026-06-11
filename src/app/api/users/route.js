import { NextResponse } from "next/server";
import db from "../../../lib/db";

// GET USERS
export async function GET() {
  try {

    const [rows] = await db.query(
      "SELECT * FROM contacts ORDER BY id ASC"
    );

    const formatted = {
      instagram: [],
      twitter: [],
      facebook: [],
      email: []
    };

    rows.forEach((user) => {

      const key =
        user.category?.toLowerCase();

      if (formatted[key]) {
        formatted[key].push(user);
      }
    });

    return NextResponse.json(
      formatted
    );

  } catch (error) {

    return NextResponse.json(
      {
        error: error.message
      },
      {
        status: 500
      }
    );
  }
}

// ADD USER
export async function POST(req) {

  try {

    const {
      id,
      name,
      phone,
      category
    } = await req.json();

    if (
      !id ||
      !name ||
      !phone ||
      !category
    ) {

      return NextResponse.json(
        {
          error:
            "All fields required"
        },
        {
          status: 400
        }
      );
    }

    await db.query(
      `
      INSERT INTO contacts
      (id, name, phone, category)
      VALUES (?, ?, ?, ?)
      `,
      [
        id,
        name,
        phone,
        category
      ]
    );

    return NextResponse.json(
      {
        message: "User added"
      },
      {
        status: 201
      }
    );

  } catch (error) {

    if (
      error.code ===
      "ER_DUP_ENTRY"
    ) {

      return NextResponse.json(
        {
          error:
            "ID already exists"
        },
        {
          status: 400
        }
      );
    }

    return NextResponse.json(
      {
        error: error.message
      },
      {
        status: 500
      }
    );
  }
}