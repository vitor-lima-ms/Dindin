import AppController from './presentation/app.controller.js';
import { ConfigModule } from '@nestjs/config';
import configuration from './infra/envConfig.js';
import HttpLoggerMiddleware from './infra/httpLogger.middleware.js';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

@Module({
  controllers: [AppController],
  imports: [ConfigModule.forRoot({ isGlobal: true, load: [configuration] })],
  providers: [],
})
export class AppModule implements NestModule {
  public configure(consumer: MiddlewareConsumer) {
    consumer.apply(HttpLoggerMiddleware).forRoutes('*');
  }
}
