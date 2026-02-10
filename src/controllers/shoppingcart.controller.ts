import { shoppingCartService } from "../services/shoppingcart.service";
import { BaseController } from "./controller.interface";
import { CreateShoppingCartDto, UpdateShoppingCartDto } from "./dto/shoppingcart.dto";
import { Request, Response } from "express";

class ShoppingCartController extends BaseController {
  constructor() {
    super("/shopping-cart");

    this.router.get("/all", this.all);
    this.router.post("/create", this.create);
    this.router.put("/:id/update", this.update);
    this.router.delete("/:id/delete", this.delete);
    this.router.get("/:id", this.getCart);
  }
  
  async all(inRes: Response) {
    const r = await shoppingCartService.getAll();
    
    inRes.send(r);
  }

  async create(inReq: Request, inRes: Response) {
    const data = inReq.body as CreateShoppingCartDto;
    const r = await shoppingCartService.create(data.userId);

    inRes.send(r);
  }

  async update(inReq: Request, inRes: Response) {
    const shoppingCartId = inReq.params.id!;
    const data = inReq.body as UpdateShoppingCartDto;
    const r = await shoppingCartService.update(shoppingCartId, data);

    inRes.send(r);
  }

  async delete(inReq: Request, inRes: Response) {
    const shoppingCartId = inReq.params.id!;
    const r = await shoppingCartService.delete(shoppingCartId);

    inRes.send(r);
  }

  async getCart(inReq: Request, inRes: Response) {
    const shoppingCartId = inReq.params.id!;
    const r = await shoppingCartService.get(shoppingCartId);

    inRes.send(r);
  }
}

export const shoppingCartController = new ShoppingCartController();