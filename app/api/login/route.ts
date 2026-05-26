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
      email,
      password,
    } = body;

    const user =
      globalForUsers.users.find(
        (u: any) =>
          u.email === email
      );

    if (!user) {

      return NextResponse.json({
        success: false,
        message:
          "User not found",
      });
    }

    if (
      user.password !== password
    ) {

      return NextResponse.json({
        success: false,
        message:
          "Invalid password",
      });
    }

    return NextResponse.json({
      success: true,
      token:
        "sample-jwt-token",
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Server Error",
    });
  }
}