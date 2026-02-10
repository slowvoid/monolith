import { reviewService } from "../services/review.service";
import { BaseController } from "./controller.interface";
import { CreateReviewDto, UpdateReviewDto } from "./dto/review.dto";
import { Request, Response } from "express";

class ReviewController extends BaseController {
  constructor() {
    super("/review");

    this.router.get("/all", this.all);
    this.router.post("/create", this.create);
    this.router.put("/:id/update", this.update);
    this.router.delete("/:id/delete", this.delete);
    this.router.get("/:id", this.getReview);
  }
  
  async all(inRes: Response) {
    const r = await reviewService.getAll();

    inRes.send(r);
  }

  async create(inReq: Request, inRes: Response) {
    const data = inReq.body as CreateReviewDto;
    const r = await reviewService.create(data.contents, data.productId, data.userId);

    inRes.send(r);
  }

  async update(inReq: Request, inRes: Response) {
    const reviewId = inReq.params.id!;
    const data = inReq.body as UpdateReviewDto;
    const r = await reviewService.update(reviewId, data);

    inRes.send(r);
  }

  async delete(inReq: Request, inRes: Response) {
    const reviewId = inReq.params.id!;
    const r =  await reviewService.delete(reviewId);

    inRes.send(r);
  }

  async getReview(inReq: Request, inRes: Response) {
    const reviewId = inReq.params.id!;
    const r = await reviewService.get(reviewId);

    inRes.send(r);
  }
}

export const reviewController = new ReviewController();