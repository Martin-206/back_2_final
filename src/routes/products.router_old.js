import { Router } from "express";
import { ProductModel } from "../models/product.model.js";
import { authCurrent } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

const router = Router();

// GET todos
router.get("/", async (req, res) => {
  const products = await ProductModel.find().lean();
  res.json({ status: "success", products });
});

// CREATE (admin)
router.post("/", authCurrent, authorizeRoles("admin"), async (req, res) => {
  const product = await ProductModel.create(req.body);
  res.status(201).json({ status: "success", product });
});

// UPDATE (admin)
router.put("/:pid", authCurrent, authorizeRoles("admin"), async (req, res) => {
  const updated = await ProductModel.findByIdAndUpdate(req.params.pid, req.body, { new: true });
  res.json({ status: "success", product: updated });
});

// DELETE (admin)
router.delete("/:pid", authCurrent, authorizeRoles("admin"), async (req, res) => {
  await ProductModel.findByIdAndDelete(req.params.pid);
  res.json({ status: "success" });
});

export default router;
