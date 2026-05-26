"use client";

import { useEffect, useState } from "react";
import Header from "../component/header";

export default function PaymentPage() {

  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {

    const currentUser =
      localStorage.getItem("currentUser");

    if (!currentUser) return;

    const storedCart = JSON.parse(
      localStorage.getItem(
        `cart_${currentUser}`
      ) || "[]"
    );

    setCart(storedCart);

  }, []);

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const tax = 10;

  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />


      {/* PAYMENT SECTION */}
      <div className="grid grid-cols-2 gap-10 p-10 margin-top-40">

        {/* LEFT */}
        <div className="bg-white p-10 rounded-3xl shadow-xl margin-top-40px">

          <h1 className="text-5xl font-bold mb-8 text-black">
            Payment Details
          </h1>

          <div className="flex flex-col gap-5">

            <div>
              <label className="text-2xl font-semibold text-black">
                Card Number
              </label>

              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full border p-4 rounded-xl text-xl mt-2"
              />
            </div>

            <div>
              <label className="text-2xl font-semibold text-black">
                Card Holder Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                className="w-full border p-4 rounded-xl text-xl mt-2"
              />
            </div>

            <div className="flex gap-5">

              <div className="w-1/2">
                <label className="text-2xl font-semibold text-black">
                  Expiry Date
                </label>

                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full border p-4 rounded-xl text-xl mt-2"
                />
              </div>

              <div className="w-1/2">
                <label className="text-2xl font-semibold text-black">
                  CVV
                </label>

                <input
                  type="password"
                  placeholder="123"
                  className="w-full border p-4 rounded-xl text-xl mt-2"
                />
              </div>

            </div>

            <div>
              <label className="text-2xl font-semibold text-black">
                Shipping Address
              </label>

              <textarea
                placeholder="Enter your address"
                className="w-full border p-4 rounded-xl text-xl mt-2 h-40"
              />
            </div>

            <button
              className="bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl text-3xl font-bold mt-4"
              onClick={() => {

                alert("Payment Successful");

                const currentUser =
                  localStorage.getItem(
                    "currentUser"
                  );

                localStorage.removeItem(
                  `cart_${currentUser}`
                );

                window.location.href =
                  "/home";
              }}
            >
              Pay Now
            </button>

          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-black text-white p-10 rounded-3xl shadow-xl margin-top-40px">

          <h1 className="text-5xl font-bold mb-8">
            Order Summary
          </h1>

          <div className="space-y-6">

            {cart.map((item) => (

              <div
                key={item.id}
                className="border-b border-gray-700 pb-4"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <h2 className="text-3xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-xl text-gray-300">
                      Quantity:
                      {item.quantity}
                    </p>

                  </div>

                  <div className="text-3xl font-bold">
                    $
                    {item.price *
                      item.quantity}
                  </div>

                </div>

              </div>
            ))}

            <div className="pt-8 space-y-4">

              <div className="flex justify-between text-2xl">

                <span>Subtotal</span>

                <span>${subtotal}</span>

              </div>

              <div className="flex justify-between text-2xl">

                <span>Shipping</span>

                <span>Free</span>

              </div>

              <div className="flex justify-between text-2xl">

                <span>Tax</span>

                <span>${tax}</span>

              </div>

              <div className="flex justify-between text-5xl font-bold text-red-500 border-t border-gray-700 pt-6">

                <span>Total</span>

                <span>${total}</span>

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}