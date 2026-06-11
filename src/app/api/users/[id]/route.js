import { NextResponse } from "next/server";
import db from "../../../../lib/db";

// DELETE
export async function DELETE(
  req,
  { params }
) {
  try {

    const { id } = await params;

    const [result] = await db.query(
      "DELETE FROM contacts WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {

      return NextResponse.json(
        {
          error: "User not found"
        },
        {
          status: 404
        }
      );
    }

    return NextResponse.json({
      message:
        "Deleted successfully"
    });

  } catch (error) {

    console.log(error);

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

// UPDATE
export async function PUT(
  req,
  { params }
) {
  try {

    const { id } = await params;

    const {
      name,
      phone
    } = await req.json();

    if (!name || !phone) {

      return NextResponse.json(
        {
          error:
            "Missing fields"
        },
        {
          status: 400
        }
      );
    }

    const [result] = await db.query(
      `
      UPDATE contacts
      SET name = ?, phone = ?
      WHERE id = ?
      `,
      [
        name,
        phone,
        id
      ]
    );

    if (result.affectedRows === 0) {

      return NextResponse.json(
        {
          error:
            "User not found"
        },
        {
          status: 404
        }
      );
    }

    return NextResponse.json({
      message:
        "Updated successfully"
    });

  } catch (error) {

    console.log(error);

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