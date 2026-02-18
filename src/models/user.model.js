import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true, trim: true },
    last_name:  { type: String, required: true, trim: true },
    email:      { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    age:        { type: Number, required: true, min: 0 },
    password:   { type: String, required: true }, // hash
    cart:       { type: mongoose.Schema.Types.ObjectId, ref: "Carts", default: null },
    role:       { type: String, default: "user", enum: ["user", "admin"] },
    resetToken: { type: String, default: null },
    resetTokenExp: { type: Date, default: null },

  },
  { timestamps: true }
);

export const UserModel = mongoose.model("Users", userSchema);
