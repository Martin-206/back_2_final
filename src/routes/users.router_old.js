import { Router } from "express";
import { UserModel } from "../models/user.model.js";
import { createHash } from "../utils/crypto.js";
import { authCurrent, authorizeRole } from "../middlewares/auth.js";

const router = Router();

// proteger CRUD para admin
router.get("/", authCurrent, authorizeRole("admin"), async (req, res) => {
  const users = await UserModel.find().select("-password").lean();
  res.json({ status: "success", users });
});

router.get("/:id", authCurrent, authorizeRole("admin"), async (req, res) => {
  const user = await UserModel.findById(req.params.id).select("-password").lean();
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json({ status: "success", user });
});

router.post("/", authCurrent, authorizeRole("admin"), async (req, res) => {
  const { first_name, last_name, email, age, password, cart, role } = req.body;

  const exists = await UserModel.findOne({ email });
  if (exists) return res.status(409).json({ error: "Email already exists" });

  const user = await UserModel.create({
    first_name,
    last_name,
    email,
    age,
    password: createHash(password),
    cart,
    role: role || "user",
  });

  const out = user.toObject();
  delete out.password;
  res.status(201).json({ status: "success", user: out });
});

router.put("/:id", authCurrent, authorizeRole("admin"), async (req, res) => {
  const data = { ...req.body };


  if (data.password) data.password = createHash(data.password);

  const updated = await UserModel.findByIdAndUpdate(req.params.id, data, { new: true })
    .select("-password")
    .lean();

  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json({ status: "success", user: updated });
});

router.delete("/:id", authCurrent, authorizeRole("admin"), async (req, res) => {
  const deleted = await UserModel.findByIdAndDelete(req.params.id).lean();
  if (!deleted) return res.status(404).json({ error: "Not found" });
  res.json({ status: "success" });
});

export default router;
