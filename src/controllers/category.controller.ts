import { type UpdateCategoryDto, type CreateCategoryDto } from "./dto/category.dto";
import { categoryService } from "../services/category.service";

import { Request, Response } from "express";
import { BaseController } from "./controller.interface";

class CategoryController extends BaseController {
  constructor() {
    super("/category");

    this.router.get("/all", this.all);
    this.router.post("/create", this.create);
    this.router.put("/:id/update", this.update);
    this.router.delete("/:id/delete", this.delete);
    this.router.get("/:id/products", this.getCategoryProducts);
    this.router.get("/:id", this.getCategory);
  }

  async all() {
    return await categoryService.getAll();
  }

  async create(inReq: Request, inRes: Response) {
    const data = inReq.body as CreateCategoryDto;
    const c = await categoryService.create({ ...data });

    inRes.send(c);
  }

  async update(inReq: Request, inRes: Response) {
    const id = inReq.params.id!;
    const data = inReq.body as UpdateCategoryDto;

    const r = await categoryService.update(id, data);

    inRes.send(r);
  }

  async delete(inReq: Request, inRes: Response) {
    const id = inReq.params.id!;
    const r = await categoryService.delete(id);

    inRes.send(r);
  }

  async getCategoryProducts(inReq: Request, inRes: Response) {
    const id = inReq.params.id!;
    const r = await categoryService.getProductsByCategoryId(id);

    inRes.send(r);
  }

  async getCategory(inReq: Request, inRes: Response) {
    const id = inReq.params.id!;
    const r = await categoryService.get(id);

    inRes.send(r);
  }
}

export const categoryController = new CategoryController();