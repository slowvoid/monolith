import { UpdateShoppingCartDto } from "../controllers/dto/shoppingcart.dto";
import { ShoppingCart } from "../models/shoppingcart.model";
import { BaseService } from "./service";

class ShoppingCartService extends BaseService {
  async getAll(): Promise<ShoppingCart[]> {
    const r = await this.db.query(`
      SELECT * FROM shopping_carts;
    `);

    return r.rows as ShoppingCart[];
  }

  async create(inUserId: string): Promise<ShoppingCart> {
    const r = await this.db.query(`
      INSERT INTO shopping_carts ('userId')
      VALUES ($1)
      RETURNING *;
    `, [inUserId]);

    return r.rows[0] as ShoppingCart;
  }

  async update(id: string, data: UpdateShoppingCartDto): Promise<ShoppingCart> {
    const r = await this.db.query(`
      UPDATE shopping_carts
      SET 'userId' = $1
      WHERE id = $2
      RETURNING *;  
    `, [data.userId, id]);

    return r.rows[0] as ShoppingCart;
  }

  async delete(id: string): Promise<boolean> {
    const r = await this.db.query(`
      DELETE FROM shopping_carts
      WHERE id = $1;  
    `, [id]);

    return r.rowCount === 1;
  }

  async get(id: string): Promise<ShoppingCart> {
    const r = await this.db.query(`
      SELECT * FROM shopping_carts
      WHERE id = $1;  
    `, [id]);

    return r.rows[0] as ShoppingCart;
  }
}

export const shoppingCartService = new ShoppingCartService();