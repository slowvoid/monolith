import { userService } from "../services/user.service";
import { BaseController } from "./controller.interface";
import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";
import { Request, Response } from "express";

class UserController extends BaseController {
  constructor() {
    super("/user");

    this.router.get("/all", this.all);
    this.router.post("/create", this.create);
    this.router.put("/:id/update", this.update);
    this.router.delete("/:id/delete", this.delete);
    this.router.get("/:id/orders", this.getUserOrders);
    this.router.get("/:id", this.getUser);
  }
  
  async all(inRes: Response) {
    const r = await userService.getAll();

    inRes.send(r);
  }

  async create(inReq: Request, inRes: Response) {
    const data = inReq.body as CreateUserDto;
    const r = await userService.create(data);

    inRes.send(r);
  }

  async update(inReq: Request, inRes: Response) {
    const userId = inReq.params.id!;
    const data = inReq.body as UpdateUserDto;
    const r = await userService.update(userId, data);

    inRes.send(r);
  }

  async delete(inReq: Request, inRes: Response) {
    const userId = inReq.params.id!;
    const r = await userService.delete(userId);

    inRes.send(r);
  }
  
  async getUserOrders(inReq: Request, inRes: Response) {
    const userId = inReq.params.id!;
    const r = await userService.getOrdersByUserId(userId);

    inRes.send(r);
  }

  async getUser(inReq: Request, inRes: Response) {
    const userId = inReq.params.id!;
    const r = await userService.get(userId);

    inRes.send(r);
  }
}

export const userController = new UserController();