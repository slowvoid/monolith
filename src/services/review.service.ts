import { UpdateReviewDto } from "../controllers/dto/review.dto";
import { Review } from "../models/review.model";
import { BaseService } from "./service";

class ReviewService extends BaseService {
  async getAll(): Promise<Review[]> {
    const r = await this.db.query(`
      SELECT * FROM reviews;  
    `);

    return r.rows as Review[];
  }

  async create(inContents: string, inProductId: string, inUserId: string): Promise<Review> {
    const r = await this.db.query(`
      INSERT INTO reviews (contents, 'userId', 'productId')
      VALUES ($1, $2, $3)
      RETURNING *;  
    `, [inContents, inUserId, inProductId]);

    return r.rows[0] as Review;
  }

  async update(id: string, data: UpdateReviewDto): Promise<Review> {
    const r = await this.db.query(`
      UPDATE reviews
      SET contents = $1, 'userId' = $2, 'productId' = $3
      WHERE id = $4
      RETURNING *;
    `, [data.contents, data.userId, data.productId, id]);

    return r.rows[0] as Review;
  }

  async delete(id: string): Promise<boolean> {
    const r = await this.db.query(`
      DELETE FROM reviews
      WHERE id = $1;  
    `, [id]);

    return r.rowCount === 1;
  }

  async get(id: string): Promise<Review> {
    const r = await this.db.query(`
      SELECT * FROM reviews
      WHERE id = $1;  
    `, [id]);

    return r.rows[0] as Review;
  }
}

export const reviewService = new ReviewService();