"use client";

import { useState } from "react";

export default function SignupPage() {

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSignup = async () => {

  const response =
    await fetch(
      "http://localhost:5000/api/signup",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          name,
          email,
          password,
        }),
      }
    );

  const data =
    await response.json();

  if (data.success) {

    alert(
      "Signup Successful"
    );

    window.location.href =
      "/login";

  } else {

    alert(data.message);
  }
};

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1 className="auth-title">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          className="auth-input"
        />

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
          onClick={handleSignup}
          className="auth-button"
        >
          Create Account
        </button>

        <p className="auth-footer">

          Already have an account?

          <a href="/login">
            Login
          </a>

        </p>

      </div>

    </div>
  );
}