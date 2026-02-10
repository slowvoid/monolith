import { orderService } from "../services/order.service";
import { BaseController } from "./controller.interface";
import { AddProductToOrderDto, CreateOrderDto, UpdateOrderDto } from "./dto/order.dto";
import { Request, Response } from "express";

class OrderController extends BaseController {
  constructor() {
    super("/order");

    this.router.get("/all", this.all);
    this.router.post("/create", this.create);
    this.router.put("/:id/product", this.addProduct);
    this.router.put("/:id/update", this.update);
    this.router.delete("/:id/delete", this.delete);
    this.router.get("/:id", this.getOrder);
  };
  
  async all(inRes: Response) {
    const all = await orderService.getAll();
    inRes.send(all);
  }

  async create(inReq: Request, inRes: Response) {
    const data = inReq.body as CreateOrderDto;
    const o = await orderService.create(data.userId, data.addressId);

    inRes.send(o);
  }

  async addProduct(inReq: Request, inRes: Response) {
    const orderId = inReq.params.id!;
    const data = inReq.body as AddProductToOrderDto;

    const r = await orderService.addProduct(orderId, data.productId);

    inRes.send(r);
  }

  async update(inReq: Request, inRes: Response) {
    const orderId = inReq.params.id!;
    const data = inReq.body as UpdateOrderDto;

    const r = await orderService.update(orderId, data);

    inRes.send(r);
  }

  async delete(inReq: Request, inRes: Response) {
    const orderId = inReq.params.id!;

    const r = await orderService.delete(orderId);

    inRes.send(r);
  }

  async getOrder(inReq: Request, inRes: Response) {
    const orderId = inReq.params.id!;
    const r = await orderService.get(orderId);

    inRes.send(r);
  }
}

export const orderController = new OrderController();