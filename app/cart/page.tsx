"use client";

import { useEffect, useState } from "react";
import Header from "../component/header";

export default function CartPage() {

  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {

  const currentUser =
    localStorage.getItem(
      "currentUser"
    );

  if (!currentUser) return;

  const storedCart =
    JSON.parse(
      localStorage.getItem(
        `cart_${currentUser}`
      ) || "[]"
    );

  setCart(storedCart);


  }, []);

  const updateCart = (updatedCart: any[]) => {

    const currentUser =
      localStorage.getItem("currentUser");

    localStorage.setItem(
      `cart_${currentUser}`,
      JSON.stringify(updatedCart)
    );

    setCart(updatedCart);
  };

  const increaseQuantity = (id: number) => {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    updateCart(updatedCart);
  };

  const decreaseQuantity = (id: number) => {

    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedCart);
  };

  const removeItem = async (
  id: number
) => {

  await fetch("/api/cart", {
    method: "DELETE",

    headers: {
      "Content-Type":
        "application/json",
    },

    body: JSON.stringify({
      id,
    }),
  });

  const response =
    await fetch("/api/cart");

  const data =
    await response.json();

  setCart(data.cart);
};

  const grandTotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* Search */}

      

        </div>

      {/* CART SECTION */}
      <div className="p-10">

        <h2 className="text-4xl font-bold mb-8 text-black">
          Shopping Cart
        </h2>

        {cart.length === 0 ? (

          <div className="bg-white p-8 rounded-xl shadow">
            <p className="text-xl text-gray-600">
              Your cart is empty
            </p>
          </div>

        ) : (

          <>
            <div className="bg-white rounded-xl shadow overflow-hidden">

              {/* TABLE HEADER */}
              <div className="grid grid-cols-5 bg-black text-white p-5 font-bold text-xl">

                <div>Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div>Total</div>
                <div>Action</div>

              </div>

              {/* CART ITEMS */}
              {cart.map((item) => (

                <div
                  key={item.id}
                  className="grid grid-cols-5 items-center p-5 border-b"
                >

                  {/* PRODUCT */}
                  <div className="flex items-center gap-4">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    <h3 className="text-xl font-semibold text-black">
                      {item.name}
                    </h3>

                  </div>

                  {/* PRICE */}
                  <div className="text-black text-lg font-medium">
                    ${item.price}
                  </div>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-4">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="bg-red-500 text-white w-10 h-10 rounded-full text-2xl"
                    >
                      -
                    </button>

                    <span className="text-black text-2xl font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      className="bg-green-500 text-white w-10 h-10 rounded-full text-2xl"
                    >
                      +
                    </button>

                  </div>

                  {/* ITEM TOTAL */}
                  <div className="text-black text-xl font-bold">
                    $
                    {item.price *
                      item.quantity}
                  </div>

                  {/* REMOVE */}
                  <div>

                    <button
                      onClick={() =>
                        removeItem(item.id)
                      }
                      className="bg-black text-white px-5 py-3 rounded-lg"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}

              {/* GRAND TOTAL */}
              <div className="flex justify-between items-center p-8 bg-gray-100">

                <h2 className="text-3xl font-bold text-black">
                  Grand Total
                </h2>

                <div className="text-4xl font-bold text-black">
                  ${grandTotal}
                </div>

              </div>
            </div>

            {/* PAYMENT BUTTON */}
            <div className="flex justify-end mt-8">

              <button
                className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-xl text-2xl font-bold"
                onClick={() =>
                  (window.location.href = "/payment")
                }
              >
                Proceed To Payment
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  );
}