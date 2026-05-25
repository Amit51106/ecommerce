import { connectDB } from "@/lib/mongodb";

import User from "@/models/User";

import bcrypt from "bcryptjs";

export async function POST(
  req: Request
) {

  await connectDB();

  const {
    name,
    email,
    password,
  } = await req.json();

  const existingUser =
    await User.findOne({
      email,
    });

  if (existingUser) {

    return Response.json({
      success: false,
      message:
        "User Already Exists",
    });
  }

  const hashedPassword =
    await bcrypt.hash(
      password,
      10
    );

  await User.create({

    name,

    email,

    password:
      hashedPassword,
  });

  return Response.json({
    success: true,
  });
}