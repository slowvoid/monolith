import { Pool } from "pg";
import { DATABASE_CONNECTION_STRING } from "../config";

let pool: Pool | null = null;

export function getDbPool() {
  if(!pool) {
    pool = new Pool({
      connectionString: DATABASE_CONNECTION_STRING,
      max: 20
    });
  }

  return pool;
}