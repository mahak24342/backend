import mongoose from "mongoose";

// ✅ Schema for user accounts
const AccountSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true, // removes extra spaces
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // ensures no duplicate emails
      lowercase: true, // saves emails in lowercase
    },
    avatar: {
      type: String,
      default: "", // optional default value
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

// 👇 Export the model
export const Account = mongoose.model("Account", AccountSchema);
