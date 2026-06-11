import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "../../../lib/db";

import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const password = formData.get("password");
    const picture = formData.get("picture");

    // uploads folder
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads"
    );

    // create folder if missing
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, {
        recursive: true,
      });
    }

    // clean file name
    const cleanName = picture.name.replace(/\s/g, "");

    // unique name
    const fileName = `${Date.now()}-${cleanName}`;

    // final path
    const uploadPath = path.join(
      uploadDir,
      fileName
    );

    // image buffer
    const bytes = await picture.arrayBuffer();

    const buffer = Buffer.from(bytes);

    // save image
    fs.writeFileSync(uploadPath, buffer);

    // image url
    const imageUrl = `/uploads/${fileName}`;

    // check existing user
    const [existing] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    // hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // save in database
await db.query(
  `
  INSERT INTO users
  (name, email, phone, password, original_password, picture)
  VALUES (?, ?, ?, ?, ?, ?)
  `,
  [
    name,
    email,
    phone,
    hashedPassword,
    password,
    imageUrl,
  ]
);

    return NextResponse.json({
      message: "Registration Successful",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: "Server Error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}