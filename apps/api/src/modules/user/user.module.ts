import { CreateUserUC } from './app/useCases/create.useCase.js';
import MailerModule from '../mailer/mailer.module.js';
import { Module } from '@nestjs/common';
import PGMainTypeOrmModule from '../database/typeorm/postgres/main/pgMainTypeOrm.module.js';
import PGMainTypeOrmUserRepository from './infra/adapters/pgMainTypeOrmUser.repository.js';
import { USER_REPOSITORY } from './app/ports/user.repository.port.js';
import UserController from './presentation/user.controller.js';
import { VerifyUserEmailUC } from './app/useCases/verifyEmail.useCase.js';

@Module({
  controllers: [UserController],
  imports: [MailerModule, PGMainTypeOrmModule],
  providers: [
    CreateUserUC,
    VerifyUserEmailUC,
    { provide: USER_REPOSITORY, useClass: PGMainTypeOrmUserRepository },
  ],
})
export default class UserModule {}
