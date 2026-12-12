import { AppModule } from './modules/app/app.module.js';
import { ConsoleLogger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

const NODE_ENV = process.env['NODE_ENV'];

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      colors: NODE_ENV === 'development' ? true : false,
      compact: NODE_ENV === 'development' ? false : true,
      json: true,
    }),
  });
  app.enableCors({ origin: process.env['CORS_ORIGIN'] });
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  await app.listen(Number(process.env['PORT']));
}
await bootstrap();
