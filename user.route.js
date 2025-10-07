import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Account } from "./account.model.js";
import { auth } from "./middleware/auth.js";

const router = express.Router();

// Register
router.post("/", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const result = await Account.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: "Account created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Account.findOne({ email });
    if (!user) return res.status(401).json({ error: "User not found" });

    const matched = bcrypt.compareSync(password, user.password);
    if (!matched) return res.status(401).json({ error: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.SECRET, {
      expiresIn: "1h",
    });

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Protected route
router.get("/:userId", auth, async (req, res, next) => {
  try {
    const reqUser = req.params.userId;
    const tokenUser = req.userId;

    if (reqUser != tokenUser) {
      const error = new Error("Not same user");
      error.statusCode = 401;
      return next(error);
    }

    const user = await Account.findOne({ _id: reqUser });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

export default router;
