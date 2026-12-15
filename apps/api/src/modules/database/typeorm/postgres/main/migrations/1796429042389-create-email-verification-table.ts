 import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateEmailVerificationTable1796429042389 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        columns: [
          {
            default: 'uuidv7()',
            isNullable: false,
            isPrimary: true,
            name: 'id',
            type: 'uuid',
          },
          { isNullable: false, name: 'user_id', type: 'uuid' },
          {
            default: 'uuidv7()',
            isNullable: false,
            name: 'verification_token',
            type: 'uuid',
          },
          {
            default: 'now()',
            isNullable: false,
            name: 'created_at',
            type: 'timestamptz',
          },
          { isNullable: true, name: 'verified_at', type: 'timestamptz' },
        ],
        foreignKeys: [
          {
            columnNames: ['user_id'],
            onDelete: 'RESTRICT',
            onUpdate: 'RESTRICT',
            referencedColumnNames: ['id'],
            referencedTableName: 'users',
          },
        ],
        name: 'email_verification',
      }),
    );
    await queryRunner.query(`
        CREATE UNIQUE INDEX "UQ_email_verification_user_id"
        ON "email_verification" ("user_id")
    `);
    await queryRunner.query(`
        CREATE INDEX "IDX_email_verification_pending_created_at"
        ON "email_verification" ("created_at")
        WHERE "verified_at" IS NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('email_verification');
  }
}
