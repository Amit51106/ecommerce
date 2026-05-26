"use client";

import { useState } from "react";

export default function LoginPage() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

const handleLogin = async () => {

  const response =
    await fetch(
      "http://localhost:5000/api/login",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

  const data =
    await response.json();

  if (data.success) {

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "currentUser",
      email
    );

    window.location.href =
      "/home";

  } else {

    alert(data.message);
  }
};

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1 className="auth-title">
          Welcome Back
        </h1>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="auth-input"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="auth-input"
        />

        <button
          onClick={handleLogin}
          className="auth-button"
        >
          Login
        </button>

        <p className="auth-footer">

          Don’t have an account?

          <a href="/signup">
            Signup
          </a>

        </p>

      </div>

    </div>
  );
}