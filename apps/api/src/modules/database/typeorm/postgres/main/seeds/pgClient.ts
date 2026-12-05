import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;
export const pool = new Pool({
  database: process.env['DB_DATABASE'],
  host: process.env['DB_HOST'],
  password: process.env['DB_PASS'],
  port: Number(process.env['DB_PORT']),
  user: process.env['DB_USER'],
});
