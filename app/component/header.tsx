"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
} from "react";

export default function Header() {

  const [cart, setCart] =
    useState<any[]>([]);

  useEffect(() => {

    const currentUser =
      localStorage.getItem(
        "currentUser"
      );

    if (!currentUser) {

      setCart([]);

      return;
    }

    const storedCart =
      JSON.parse(
        localStorage.getItem(
          `cart_${currentUser}`
        ) || "[]"
      );

    setCart(storedCart);

  }, []);

  return (

    <nav className="navbar">

      {/* LEFT */}
      <div className="nav-left">

        <h1 className="logo">
          ShopMate
        </h1>

      </div>

      {/* CENTER */}
      <div className="nav-center">

        <Link
          href="/home"
          className="nav-link"
        >
          Home
        </Link>

        <a className="nav-link">
          Shop
        </a>

        <a className="nav-link">
          Categories
        </a>

        <a className="nav-link">
          Deals
        </a>

        <a className="nav-link">
          Contact
        </a>

      </div>

      {/* RIGHT */}
      <div className="nav-right">

        <input
          type="text"
          placeholder="Search premium products..."
          className="search-box"
        />

        <Link
          href="/cart"
          className="nav-btn cart-btn"
        >
          Cart (
          {
            cart.reduce(
              (total, item) =>
                total +
                item.quantity,
              0
            )
          }
          )
        </Link>

        <button
          className="nav-btn logout-btn"
          onClick={() => {

            localStorage.removeItem(
              "token"
            );

            localStorage.removeItem(
              "currentUser"
            );

            window.location.href =
              "/login";
          }}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}