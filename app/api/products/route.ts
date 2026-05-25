import { NextResponse } from "next/server";

export async function GET() {

  const products = [

    {
      id: 1,
      title: "Smart Watch",
      price: 99,
      image: "/watch.jpg",
    },

    {
      id: 2,
      title: "Sneakers",
      price: 79,
      image: "/shoe.jpg",
    },

    {
      id: 3,
      title: "Headphones",
      price: 59,
      image: "/headphone.jpg",
    },

  ];

  return NextResponse.json({
    success: true,
    products,
  });
}