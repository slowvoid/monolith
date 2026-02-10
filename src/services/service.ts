import { Pool } from "pg";
import { getDbPool } from "../lib/database";

export class BaseService {
  protected db: Pool;

  constructor() {
    this.db = getDbPool();
  }
}