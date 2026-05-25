import { connectDB } from "@/lib/mongodb";

import User from "@/models/User";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

export async function POST(
  req: Request
) {

  await connectDB();

  const {
    email,
    password,
  } = await req.json();

  const user =
    await User.findOne({
      email,
    });

  if (!user) {

    return Response.json({
      success: false,
      message:
        "User Not Found",
    });
  }

  const isMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isMatch) {

    return Response.json({
      success: false,
      message:
        "Wrong Password",
    });
  }

  const token = jwt.sign(
    {
      userId: user._id,
    },
    "secretkey"
  );

  return Response.json({
    success: true,
    token,
  });
}