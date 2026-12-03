import { pool } from './pgClient.js';
import { usersSeed } from './0001-users/data.js';

async function main() {
  if (process.env['NODE_ENV'] !== 'development')
    throw new Error(
      'Seeds são permitidos apenas com "NODE_ENV === development"',
    );

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const checkIfAlreadyBeenSownQueryText = `
      SELECT file_name
      FROM seeds
      WHERE file_name = $1;
    `;
    const insertOnSeedQueryText = `
      INSERT INTO seeds(file_name)
      VALUES ($1);
    `;
    // Users seed start
    const usersAlreadyBeenSown = await client.query(
      checkIfAlreadyBeenSownQueryText,
      [usersSeed.fileName],
    );
    if (!usersAlreadyBeenSown.rowCount) {
      const usersQueryText = `
        INSERT INTO users(id, email, first_name, last_name, password_hash, created_at, updated_at, deleted_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8);
      `;
      for (const user of usersSeed.users) {
        await client.query(usersQueryText, [
          user.id,
          user.email,
          user.firstName,
          user.lastName,
          user.passwordHash,
          user.createdAt,
          user.updatedAt,
          user.deletedAt || null,
        ]);
      }
      await client.query(insertOnSeedQueryText, [usersSeed.fileName]);
    }
    // Users seed end
    await client.query('COMMIT');
  } catch (error) {
    client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

main().catch((error) => console.log(error));
