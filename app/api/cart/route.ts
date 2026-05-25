import { NextResponse } from "next/server";

import User from "@/models/User";

import { connectDB } from "@/lib/mongodb";

// ==============================
// GET USER CART
// ==============================

export async function GET(req: Request) {

  try {

    await connectDB();

    const { searchParams } =
      new URL(req.url);

    const email =
      searchParams.get("email");

    if (!email) {

      return NextResponse.json({
        success: false,
        message: "Email required",
      });
    }

    const user =
      await User.findOne({ email });

    if (!user) {

      return NextResponse.json({
        success: false,
        message: "User not found",
      });
    }

    return NextResponse.json({

      success: true,

      cart: user.cart,

    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Failed to fetch cart",
    });
  }
}

// ==============================
// ADD TO CART
// ==============================

export async function POST(req: Request) {

  try {

    await connectDB();

    const body = await req.json();

    const {
      email,
      product,
    } = body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return NextResponse.json({
        success: false,
        message: "User not found",
      });
    }

    // Find product in cart
    const existingProduct =
      user.cart.find(
        (item: any) =>
          item.id === product.id
      );

    if (existingProduct) {

      existingProduct.quantity += 1;

    } else {

      user.cart.push({

        ...product,

        quantity: 1,

      });
    }

    await user.save();

    return NextResponse.json({

      success: true,

      cart: user.cart,

    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Failed to add product",
    });
  }
}

// ==============================
// UPDATE QUANTITY
// ==============================

export async function PUT(req: Request) {

  try {

    await connectDB();

    const body = await req.json();

    const {
      email,
      productId,
      action,
    } = body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return NextResponse.json({
        success: false,
        message: "User not found",
      });
    }

    const product =
      user.cart.find(
        (item: any) =>
          item.id === productId
      );

    if (!product) {

      return NextResponse.json({
        success: false,
        message: "Product not found",
      });
    }

    if (action === "increase") {

      product.quantity += 1;
    }

    if (
      action === "decrease" &&
      product.quantity > 1
    ) {

      product.quantity -= 1;
    }

    await user.save();

    return NextResponse.json({

      success: true,

      cart: user.cart,

    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Failed to update cart",
    });
  }
}

// ==============================
// DELETE PRODUCT
// ==============================

export async function DELETE(req: Request) {

  try {

    await connectDB();

    const body = await req.json();

    const {
      email,
      productId,
    } = body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return NextResponse.json({
        success: false,
        message: "User not found",
      });
    }

    user.cart =
      user.cart.filter(
        (item: any) =>
          item.id !== productId
      );

    await user.save();

    return NextResponse.json({

      success: true,

      cart: user.cart,

    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Failed to delete product",
    });
  }
}