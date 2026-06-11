import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET;

export function createAccessToken(user) {

  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    {
      expiresIn: "5m",
    }
  );
}

export function verifyAccessToken(
  token
) {
  try {

    return jwt.verify(
      token,
      JWT_SECRET
    );

  } catch {

    return null;
  }
}