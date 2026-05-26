const express =
  require("express");

const router =
  express.Router();

const User =
  require("../models/User");

/* =========================
   SIGNUP ROUTE
========================= */

router.post(
  "/signup",
  async (req, res) => {

    try {

      const {
        name,
        email,
        password,
      } = req.body;

      // Clean input
      const cleanName =
        name.trim();

      const cleanEmail =
        email.trim();

      const cleanPassword =
        password.trim();

      // Check existing user
      const existingUser =
        await User.findOne({
          email: cleanEmail,
        });

      if (existingUser) {

        return res.json({
          success: false,
          message:
            "User already exists",
        });
      }

      // Create new user
      const newUser =
        new User({
          name: cleanName,
          email: cleanEmail,
          password:
            cleanPassword,
        });

      // Save to MongoDB
      await newUser.save();

      console.log(
        "User Saved:",
        newUser
      );

      res.json({
        success: true,
        message:
          "Signup Successful",
      });

    } catch (error) {

      console.log(error);

      res.json({
        success: false,
        message:
          "Server Error",
      });
    }
  }
);

/* =========================
   LOGIN ROUTE
========================= */

router.post(
  "/login",
  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      // Clean input
      const cleanEmail =
        email.trim();

      const cleanPassword =
        password.trim();

      // Find user
      const user =
        await User.findOne({
          email: cleanEmail,
        });

      console.log(
        "Database User:",
        user
      );

      console.log(
        "Entered Password:",
        cleanPassword
      );

      // User not found
      if (!user) {

        return res.json({
          success: false,
          message:
            "User not found",
        });
      }

      console.log(
        "Database Password:",
        user.password
      );

      // Password check
      if (
        user.password.trim() !==
        cleanPassword
      ) {

        return res.json({
          success: false,
          message:
            "Invalid password",
        });
      }

      // Login success
      res.json({
        success: true,
        token:
          "sample-token",
      });

    } catch (error) {

      console.log(error);

      res.json({
        success: false,
        message:
          "Server Error",
      });
    }
  }
);

module.exports = router;