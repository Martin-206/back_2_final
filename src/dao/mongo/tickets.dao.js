import { TicketModel } from "../../models/ticket.model.js";

export class TicketsDAO {
  create = (data) => TicketModel.create(data);
  getById = (id) => TicketModel.findById(id).populate("products.product").lean();
}
