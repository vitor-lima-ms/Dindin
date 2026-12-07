import { CreateEmailVerificationUC } from './app/useCases/create.useCase.js';
import { FindEmailVerificationByUserIdUC } from './app/useCases/findByUserId.useCase.js';
import { MAILER_REPOSITORY } from './app/ports/mailer.repository.port.js';
import { Module } from '@nestjs/common';
import PGMainTypeOrmMailerRepository from './infra/adapters/pgMainTypeOrmMailer.repository.js';
import PGMainTypeOrmModule from '../database/typeorm/postgres/main/pgMainTypeOrm.module.js';

@Module({
  exports: [
    CreateEmailVerificationUC,
    FindEmailVerificationByUserIdUC,
    MAILER_REPOSITORY,
  ],
  imports: [PGMainTypeOrmModule],
  providers: [
    CreateEmailVerificationUC,
    FindEmailVerificationByUserIdUC,
    { provide: MAILER_REPOSITORY, useClass: PGMainTypeOrmMailerRepository },
  ],
})
export default class MailerModule {}
