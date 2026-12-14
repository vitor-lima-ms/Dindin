import { APP_GUARD } from '@nestjs/core';
import { AUTH_SERVICE } from './app/ports/auth.service.port.js';
import AuthController from './presentation/auth.controller.js';
import AuthGuard from './infra/auth.guard.js';
import AuthService from './infra/auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { LoginUC } from './app/useCases/login.useCase.js';
import { Module } from '@nestjs/common';
import UserModule from '../user/user.module.js';

@Module({
  controllers: [AuthController],
  imports: [
    JwtModule.register({
      secret: process.env['JWT_SECRET'],
      signOptions: { expiresIn: '8h' },
    }),
    UserModule,
  ],
  providers: [
    LoginUC,
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: AUTH_SERVICE, useClass: AuthService },
  ],
})
export default class AuthModule {}
