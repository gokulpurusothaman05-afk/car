import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

// Create an initial admin account from .env if none exists yet
const seedAdmin = async () => {
  try {
    const existingAdmin = await Admin.findOne({ role: "admin" });
    if (existingAdmin) {
      return;
    }

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      console.warn(
        "Admin seed skipped: set ADMIN_EMAIL and ADMIN_PASSWORD in .env to create the initial admin."
      );
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await Admin.create({
      name: "Dealership Admin",
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "admin",
    });

    console.log(`Initial admin account created for ${email}`);
  } catch (error) {
    console.error("Failed to seed initial admin:", error.message);
  }
};

export default seedAdmin;
