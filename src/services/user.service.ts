import { CreateUserDto, UpdateUserDto } from "../controllers/dto/user.dto";
import { User } from "../models/user.model";
import { BaseService } from "./service";

class UserService extends BaseService {
  async getAll(): Promise<User[]> {
    const r = await this.db.query(`
      SELECT * FROM users;  
    `);

    return r.rows as User[];
  }

  async create(data: CreateUserDto): Promise<User> {
    const r = await this.db.query(`
      INSERT INTO users (name, email)
      VALUES ($1, $2)
      RETURNING *;  
    `, [data.name, data.email]);

    return r.rows[0] as User;
  }

  async update(id: string, data: UpdateUserDto): Promise<User> {
    const r = await this.db.query(`
      UPDATE users
      SET name = $1, email = $2
      WHERE id = $3
      RETURNING *;  
    `, [data.name, data.email, id]);

    return r.rows[0] as User;
  }

  async delete(id: string): Promise<boolean> {
    const r = await this.db.query(`
      DELETE FROM users
      WHERE id = $1;  
    `, [id]);

    return r.rowCount === 1;
  }

  async get(id: string): Promise<User> {
    const r = await this.db.query(`
      SELECT * FROM users
      WHERE id = $1;  
    `, [id]);

    return r.rows[0] as User;
  }

  async getOrdersByUserId(inUserId: string) {
    const r = await this.db.query(`
      SELECT * FROM users u
      JOIN orders o ON o.'userId' = u.id
      WHERE u.id = $1; 
    `, [inUserId]);

    return r.rows[0];
  }
}

export const userService = new UserService();