import { dataSourceOptions } from './dataSource.config.js';
import { Module } from '@nestjs/common';
import PGMainTypeOrmProvider from './pgMainTypeOrm.provider.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  exports: [PGMainTypeOrmProvider],
  imports: [TypeOrmModule.forRoot(dataSourceOptions)],
  providers: [PGMainTypeOrmProvider],
})
export default class PGMainTypeOrmModule {}
