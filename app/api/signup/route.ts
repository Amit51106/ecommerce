import { NextResponse } from "next/server";

// Global users array
const globalForUsers = global as any;

if (!globalForUsers.users) {
  globalForUsers.users = [];
}

export async function POST(
  req: Request
) {

  try {

    const body =
      await req.json();

    const {
      name,
      email,
      password,
    } = body;

    const existingUser =
      globalForUsers.users.find(
        (user: any) =>
          user.email === email
      );

    if (existingUser) {

      return NextResponse.json({
        success: false,
        message:
          "User already exists",
      });
    }

    globalForUsers.users.push({
      name,
      email,
      password,
    });

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Server Error",
    });
  }
}