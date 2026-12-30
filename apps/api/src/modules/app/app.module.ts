import AppController from './presentation/app.controller.js';
import AuthModule from '../auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import configuration from './infra/envConfig.js';
import CronModule from '../cron/cron.module.js';
import HttpLoggerMiddleware from './infra/httpLogger.middleware.js';
import PGMainTypeOrmModule from '../database/typeorm/postgres/main/pgMainTypeOrm.module.js';
import UserModule from '../user/user.module.js';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

@Module({
  controllers: [AppController],
  imports: [
    AuthModule,
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    CronModule,
    PGMainTypeOrmModule,
    UserModule,
  ],
  providers: [],
})
export class AppModule implements NestModule {
  public configure(consumer: MiddlewareConsumer) {
    consumer.apply(HttpLoggerMiddleware).forRoutes('*');
  }
}
