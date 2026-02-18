import { ProductModel } from "../../models/product.model.js";

export class ProductsDAO {
  getAll = () => ProductModel.find().lean();
  getById = (id) => ProductModel.findById(id);
  getByCode = (code) => ProductModel.findOne({ code });
  create = (data) => ProductModel.create(data);
  updateById = (id, data) => ProductModel.findByIdAndUpdate(id, data, { new: true });
  deleteById = (id) => ProductModel.findByIdAndDelete(id);
}
