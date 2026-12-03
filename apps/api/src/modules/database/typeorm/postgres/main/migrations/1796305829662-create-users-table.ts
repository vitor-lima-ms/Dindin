import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUserTable1796305829662 implements MigrationInterface {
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
          { isNullable: false, length: '255', name: 'email', type: 'varchar' },
          {
            isNullable: false,
            length: '100',
            name: 'first_name',
            type: 'varchar',
          },
          {
            isNullable: false,
            length: '100',
            name: 'last_name',
            type: 'varchar',
          },
          {
            isNullable: false,
            length: '255',
            name: 'password_hash',
            type: 'varchar',
          },
          {
            default: 'now()',
            isNullable: false,
            name: 'created_at',
            type: 'timestamptz',
          },
          {
            default: 'now()',
            isNullable: false,
            name: 'updated_at',
            type: 'timestamptz',
          },
          { isNullable: true, name: 'deleted_at', type: 'timestamptz' },
        ],
        name: 'users',
      }),
    );
    await queryRunner.query(`
        CREATE UNIQUE INDEX "UQ_users_email_active"
        ON "users" (lower("email"))
        WHERE "deleted_at" IS NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('users');
  }
}
