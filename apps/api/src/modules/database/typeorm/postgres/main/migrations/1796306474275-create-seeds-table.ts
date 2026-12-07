import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateSeedsTable1796306474275 implements MigrationInterface {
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
          {
            isNullable: false,
            length: '255',
            name: 'file_name',
            type: 'varchar',
          },
          {
            default: 'now()',
            isNullable: false,
            name: 'created_at',
            type: 'timestamptz',
          },
        ],
        name: 'seeds',
      }),
    );
    await queryRunner.query(`
        CREATE UNIQUE INDEX "UQ_seeds_file_name"
        ON "seeds" ("file_name")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('seeds');
  }
}
