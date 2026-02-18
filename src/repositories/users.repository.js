export class UsersRepository {
  constructor(dao) { this.dao = dao; }

  getAll() { return this.dao.getAll(); }
  getById(id) { return this.dao.getById(id); }
  getByEmail(email) { return this.dao.getByEmail(email); }
  create(data) { return this.dao.create(data); }
  updateById(id, data) { return this.dao.updateById(id, data); }
  deleteById(id) { return this.dao.deleteById(id); }
}
