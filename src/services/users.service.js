import { createHash } from "../utils/crypto.js";
import { UserDTO } from "../dto/user.dto.js";
import { ERRORS } from "../utils/errors.js";

export class UsersService {
  constructor(usersRepo) {
    this.usersRepo = usersRepo;
  }

  async getAll() {
    const users = await this.usersRepo.getAll();
    return users.map(u => new UserDTO(u));
  }

  async getById(id) {
    const user = await this.usersRepo.getById(id);
    if (!user) throw ERRORS.NOT_FOUND("User not found");
    return new UserDTO(user);
  }

  async create(payload) {
    const exists = await this.usersRepo.getByEmail(payload.email);
    if (exists) throw ERRORS.CONFLICT("Email already exists");

    const created = await this.usersRepo.create({
      first_name: payload.first_name,
      last_name: payload.last_name,
      email: payload.email,
      age: payload.age,
      password: createHash(payload.password),
      cart: payload.cart ?? null,
      role: payload.role ?? "user",
    });

    return new UserDTO(created);
  }

  async update(id, payload) {
    const data = { ...payload };
    if (data.password) data.password = createHash(data.password);

    const updated = await this.usersRepo.updateById(id, data);
    if (!updated) throw ERRORS.NOT_FOUND("User not found");

    return new UserDTO(updated);
  }

  async delete(id) {
    const ok = await this.usersRepo.deleteById(id);
    if (!ok) throw ERRORS.NOT_FOUND("User not found");
    return true;
  }
}
