export class TicketsRepository {
  constructor(dao) { this.dao = dao; }

  create(data) { return this.dao.create(data); }
  getById(id) { return this.dao.getById(id); }
}
