import { emailVerificationsSeed } from './0002-email_verification/data.js';
import { faker } from '@faker-js/faker';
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
    const insertedUsers: { id: string; createdAt: Date }[] = [];
    if (!usersAlreadyBeenSown.rowCount) {
      const usersQueryText = `
        INSERT INTO users(id, email, first_name, last_name, password_hash, created_at, updated_at, deleted_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING id, created_at;
      `;
      for (const user of usersSeed.users) {
        const insertedUser = await client.query(usersQueryText, [
          user.id,
          user.email,
          user.firstName,
          user.lastName,
          user.passwordHash,
          user.createdAt,
          user.updatedAt,
          user.deletedAt || null,
        ]);
        insertedUsers.push({
          createdAt: insertedUser.rows[0].created_at,
          id: insertedUser.rows[0].id,
        });
      }
      await client.query(insertOnSeedQueryText, [usersSeed.fileName]);
    }
    // Users seed end
    // Email Verification seed start
    const emailVerificationsAlreadyBeenSown = await client.query(
      checkIfAlreadyBeenSownQueryText,
      [emailVerificationsSeed.fileName],
    );
    console.log(emailVerificationsAlreadyBeenSown);
    if (!emailVerificationsAlreadyBeenSown.rowCount) {
      const emailVerificationsQueryText = `
        INSERT INTO email_verification(id, user_id, verification_token, created_at, verified_at)
        VALUES ($1, $2, $3, $4, $5);
      `;
      let iterationCounter = 0;
      for (const insertedUser of insertedUsers) {
        const refDate = new Date();

        emailVerificationsSeed.emailVerifications[iterationCounter].createdAt =
          new Date(
            new Date(insertedUser.createdAt).setFullYear(
              refDate.getFullYear() + 1,
            ),
          );

        const randomInt = faker.number.int({ max: 10, min: 0 });
        emailVerificationsSeed.emailVerifications[iterationCounter].verifiedAt =
          randomInt % 2 === 0 ?
            new Date(
              new Date(insertedUser.createdAt).setFullYear(
                refDate.getFullYear() + 2,
              ),
            )
          : undefined;

        await client.query(emailVerificationsQueryText, [
          emailVerificationsSeed.emailVerifications[iterationCounter].id,
          insertedUser.id,
          emailVerificationsSeed.emailVerifications[iterationCounter]
            .verificationToken,
          emailVerificationsSeed.emailVerifications[iterationCounter].createdAt,
          emailVerificationsSeed.emailVerifications[iterationCounter]
            .verifiedAt,
        ]);

        iterationCounter++;
      }
      await client.query(insertOnSeedQueryText, [
        emailVerificationsSeed.fileName,
      ]);
    }
    // Email Verification seed end
    await client.query('COMMIT');
  } catch (error) {
    client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

main().catch((error) => console.log(error));
