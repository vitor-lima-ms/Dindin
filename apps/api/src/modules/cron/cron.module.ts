import BucketModule from '../bucket/bucket.module.js';
import { CRON_PORT } from './app/ports/cron.port.js';
import { Module } from '@nestjs/common';
import NestCronAdapter from './infra/adapters/nestCron.adapter.js';
import { ScheduleModule } from '@nestjs/schedule';
import UserModule from '../user/user.module.js';

@Module({
  imports: [BucketModule, ScheduleModule.forRoot(), UserModule],
  providers: [{ provide: CRON_PORT, useClass: NestCronAdapter }],
})
export default class CronModule {}
