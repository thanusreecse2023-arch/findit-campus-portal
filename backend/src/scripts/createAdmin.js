
require("dotenv").config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const User = require("../models/User");
const connectDatabase = require("../config/db");

async function createAdmin() {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env"
    );
  }

  if (password.length < 12) {
    throw new Error("Admin password must be at least 12 characters.");
  }

  // Use the same verified Atlas connection as the backend server.
  await connectDatabase();

  const normalizedEmail = email.trim().toLowerCase();
  const hashedPassword = await bcrypt.hash(password, 12);

  let admin = await User.findOne({
    email: normalizedEmail,
  });

  if (!admin) {
    admin = new User({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });
  } else {
    admin.name = name.trim();
    admin.password = hashedPassword;
    admin.role = "admin";
    admin.isActive = true;
  }

  await admin.save();

  console.log("Admin account created or updated successfully.");
  console.log("Admin email:", normalizedEmail);
}

createAdmin()
  .catch((error) => {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
