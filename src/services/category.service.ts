import { CreateCategoryDto, UpdateCategoryDto } from "../controllers/dto/category.dto";
import { Category } from "../models/category.model";
import { BaseService } from "./service";

class CategoryService extends BaseService {
  async create(data: CreateCategoryDto): Promise<Category> {
    const r = await this.db.query(`
      INSERT INTO category (name)
      VALUES ($1)
      RETURNING *;
    `, [data.name]);

    return r.rows[0] as Category;
  }

  async update(id: string, data: UpdateCategoryDto): Promise<Category> {
    const r = await this.db.query(`
      UPDATE category SET name = $1
      WHERE id = $3
      RETURNING *;
    `, [data.name, id]);

    return r.rows[0] as Category;
  }

  async delete(id: string): Promise<boolean> {
    const r = await this.db.query(`
      DELETE FROM category
      WHERE id = $1;  
    `, [id]);

    return r.rowCount === 1;
  }

  async get(id: string): Promise<Category> {
    const r = await this.db.query(`
      SELECT * FROM category
      WHERE id = $1;
    `, [id]);

    return r.rows[0] as Category;
  }

  async getAll(): Promise<Category[]> {
    const r = await this.db.query(`
      SELECT * FROM category;
    `);

    return r.rows as Category[];
  }

  async getProductsByCategoryId(inCategoryId: string): Promise<Category[]> {
    const r = await this.db.query(`
      SELECT * FROM category c
      JOIN products_categories pc ON c.id = pc.'categoryId' 
      JOIN product p ON pc.'productId' = p.id
      WHERE c.id = $1;
    `, [inCategoryId]);

    return r.rows as Category[];
  }
}

export const categoryService = new CategoryService();