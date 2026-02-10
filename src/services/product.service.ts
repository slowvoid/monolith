import { CreateProductDto, UpdateProductDto } from "../controllers/dto/product.dto";
import { Product } from "../models/product.model";
import { BaseService } from "./service";

class ProductService extends BaseService {
  async create(data: CreateProductDto): Promise<Product> {
    const r = await this.db.query(`
      INSERT INTO products (name, price, description, tags)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `, [data.name, data.price, data.description, data.tags]);

    return r.rows[0] as Product;
  }

  async update(id: string, data: UpdateProductDto): Promise<Product> {
    const r = await this.db.query(`
      UPDATE product
      SET name = $1, price = $2, description = $3, tags = $4
      WHERE id = $5
      RETURNING *; 
    `, [data.name, data.price, data.description, data.tags, id]);

    return r.rows[0] as Product;
  }

  async delete(id: string): Promise<boolean> {
    const r = await this.db.query(`
      DELETE FROM products
      WHERE id = $1;  
    `, [id]);

    return r.rowCount === 1;
  }

  async get(id: string): Promise<Product> {
    const r = await this.db.query(`
      SELECT * FROM product
      WHERE id = $1;
    `, [id]);

    return r.rows[0] as Product;
  }

  async getAll(): Promise<Product[]> {
    const r = await this.db.query(`
      SELECT * FROM product;  
    `);

    return r.rows as Product[];
  }
}

export const productService = new ProductService();