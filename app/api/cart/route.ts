import { NextResponse } from "next/server";

// Temporary in-memory cart
// In real project this would be MongoDB
let cartDatabase: any[] = [];

/* =========================
   GET CART ITEMS
========================= */

export async function GET() {

  return NextResponse.json({
    success: true,
    cart: cartDatabase,
  });
}

/* =========================
   ADD TO CART
========================= */

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const {
      id,
      name,
      price,
      image,
      quantity,
    } = body;

    // Check product exists
    const existingProduct =
      cartDatabase.find(
        (item) => item.id === id
      );

    if (existingProduct) {

      existingProduct.quantity += quantity;

    } else {

      cartDatabase.push({
        id,
        name,
        price,
        image,
        quantity,
      });
    }

    return NextResponse.json({
      success: true,
      message:
        "Product added to cart",
      cart: cartDatabase,
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Server Error",
    });
  }
}

/* =========================
   REMOVE FROM CART
========================= */

export async function DELETE(req: Request) {

  try {

    const body = await req.json();

    const { id } = body;

    cartDatabase =
      cartDatabase.filter(
        (item) => item.id !== id
      );

    return NextResponse.json({
      success: true,
      message:
        "Product removed",
      cart: cartDatabase,
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      message: "Delete Failed",
    });
  }
}