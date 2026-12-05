import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';

export default class PGMainTypeOrmProvider {
  public getDataSource(): DataSource {
    return this.dataSource;
  }

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}
}
