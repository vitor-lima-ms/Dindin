import { pool } from './pgClient.js';

const SCHEMAS_TO_RESET = ['public'];

async function main() {
  if (process.env['NODE_ENV'] !== 'development')
    throw new Error('Reset permitido apenas com "NODE_ENV === development"');

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const tablesToDrop = await client.query(
      `SELECT tablename FROM pg_tables WHERE schemaname IN ('${SCHEMAS_TO_RESET.join(', ')}')`,
    );
    for (const tableToDrop of tablesToDrop.rows) {
      await client.query(`DROP TABLE ${tableToDrop.tablename} CASCADE`);
    }
    await client.query('COMMIT');
  } catch (error) {
    client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

main().catch((error) => console.log(error));
