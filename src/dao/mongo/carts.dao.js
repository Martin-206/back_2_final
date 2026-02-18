import { CartModel } from "../../models/cart.model.js";

export class CartsDAO {
  createEmpty = () => CartModel.create({ products: [] });
  getById = (id) => CartModel.findById(id);
  getByIdPopulated = (id) => CartModel.findById(id).populate("products.product");
  save = (cart) => cart.save();
}
