import { UserModel } from "../../models/user.model.js";

export class UsersDAO {
  getAll = () => UserModel.find().lean();
  getById = (id) => UserModel.findById(id).lean();
  getByEmail = (email) => UserModel.findOne({ email });
  create = (data) => UserModel.create(data);
  updateById = (id, data) => UserModel.findByIdAndUpdate(id, data, { new: true }).lean();
  deleteById = async (id) => {
    const r = await UserModel.findByIdAndDelete(id);
    return !!r;
  };
}
