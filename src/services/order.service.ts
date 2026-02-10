import { UpdateOrderDto } from "../controllers/dto/order.dto";
import { Order } from "../models/order.model";
import { BaseService } from "./service";

class OrderService extends BaseService {
  async getAll(): Promise<Order[]> {
    const r = await this.db.query(`SELECT * FROM orders;`);
    return r.rows as Order[];
  }

  async create(inUserId: string, inAddressId: string): Promise<Order> {
    const r = await this.db.query(`
      INSERT INTO orders ('userId', 'addressId')
      VALUES ($1, $2)
      RETURNING *;  
    `, [inUserId, inAddressId]);

    return r.rows[0] as Order;
  }

  async update(id: string, data: UpdateOrderDto): Promise<Order> {
    const r = await this.db.query(`
      UPDATE orders
      SET 'updatedAt' = $1, 'userId' = $2, 'addressId' = $3
      WHERE id = $4
      RETURNING *;
    `, [new Date(), data.userId, data.addressId, id]);

    return r.rows[0] as Order;
  }

  async delete(id: string): Promise<boolean> {
    const r = await this.db.query(`
      DELETE FROM orders
      WHERE id = $1;
    `, [id]);

    return r.rowCount === 1;
  }

  async get(id: string): Promise<Order> {
    const r = await this.db.query(`
      SELECT * FROM orders
      WHERE id = $1;
    `, [id]);

    return r.rows[0] as Order;
  }

  async addProduct(inOrderId: string, inProductId: string): Promise<Order> {
    await this.db.query(`
      INSERT INTO order_items ('productId', 'orderId')
      VALUES ($1, $2);
    `, [inProductId, inOrderId]);

    // TODO: Include products in result
    const r = await this.db.query(`
      SELECT * FROM orders WHERE id = $1;
    `, [inOrderId]);

    return r.rows[0] as Order;
  }
}

export const orderService = new OrderService();