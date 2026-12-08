import { FindEmailVerificationByUserIdUC } from './app/useCases/findByUserId.useCase.js';
import { GenerateNewEmailVerificationTokenUC } from './app/useCases/generateNewVerificationToken.useCase.js';
import { MAILER_REPOSITORY } from './app/ports/mailer.repository.port.js';
import { MAILER_SERVICE } from './app/ports/mailer.service.port.js';
import { Module } from '@nestjs/common';
import PGMainTypeOrmMailerRepository from './infra/adapters/pgMainTypeOrmMailer.repository.js';
import PGMainTypeOrmModule from '../database/typeorm/postgres/main/pgMainTypeOrm.module.js';
import ResendMailerService from './infra/adapters/resendMailer.service.js';
import { SetEmailVerificationVerifiedAtUC } from './app/useCases/setVerifiedAt.useCase.js';

@Module({
  exports: [
    FindEmailVerificationByUserIdUC,
    GenerateNewEmailVerificationTokenUC,
    MAILER_SERVICE,
    SetEmailVerificationVerifiedAtUC,
  ],
  imports: [PGMainTypeOrmModule],
  providers: [
    FindEmailVerificationByUserIdUC,
    GenerateNewEmailVerificationTokenUC,
    SetEmailVerificationVerifiedAtUC,
    { provide: MAILER_REPOSITORY, useClass: PGMainTypeOrmMailerRepository },
    { provide: MAILER_SERVICE, useClass: ResendMailerService },
  ],
})
export default class MailerModule {}
