import { productService } from "../services/product.service";
import { BaseController } from "./controller.interface";
import { CreateProductDto, UpdateProductDto } from "./dto/product.dto";
import { Request, Response } from "express";

class ProductController extends BaseController {
  constructor() {
    super("/product");

    this.router.get("/all", this.all);
    this.router.post("/create", this.create);
    this.router.put("/:id/update", this.update);
    this.router.delete("/:id/delete", this.delete);
    this.router.get("/:id", this.getProduct);
  }

  async all(inRes: Response) {
    const r = await productService.getAll();
    
    inRes.send(r);
  }

  async create(inReq: Request, inRes: Response) {
    const data = inReq.body as CreateProductDto;
    const r = await productService.create(data);

    inRes.send(r);
  }

  async update(inReq: Request, inRes: Response) {
    const productId = inReq.params.id!;
    const data = inReq.body as UpdateProductDto;
    const r = await productService.update(productId, data);

    inRes.send(r);
  }

  async delete(inReq: Request, inRes: Response) {
    const productId = inReq.params.id!;
    const r = await productService.delete(productId);

    inRes.send(r);
  }

  async getProduct(inReq: Request, inRes: Response) {
    const productId = inReq.params.id!;
    const r = await productService.get(productId);

    inRes.send(r);
  }
}

export const productController = new ProductController();