// 'dotenv/config' é necessário aqui pois não conseguimos injetar ConfigModule/Service
import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';

export const dataSourceOptions: DataSourceOptions = {
  database: process.env['DB_DATABASE'],
  host: process.env['DB_HOST'],
  migrations: [import.meta.dirname + '/migrations/**/*{.js,.ts}'],
  migrationsTableName: 'typeorm_migrations',
  password: process.env['DB_PASS'],
  port: Number(process.env['DB_PORT']),
  synchronize: false,
  type: 'postgres',
  username: process.env['DB_USER'],
};

export default new DataSource(dataSourceOptions);
