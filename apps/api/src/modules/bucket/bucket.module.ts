import { BUCKET_PORT } from './app/ports/bucket.port.js';
import bucketFactory from './infra/bucket.factory.js';
import { ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import RailwayBucketAdapter from './infra/adapters/railwayBucket.adapter.js';
import { StorageModule } from '@nestjs/storage';

@Module({
  exports: [BUCKET_PORT],
  imports: [
    StorageModule.forRootAsync({
      inject: [ConfigService],
      useFactory: bucketFactory,
    }),
  ],
  providers: [{ provide: BUCKET_PORT, useClass: RailwayBucketAdapter }],
})
export default class BucketModule {}
