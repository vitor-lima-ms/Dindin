import BucketModule from '../bucket/bucket.module.js';
import { CreateUserUC } from './app/useCases/create.useCase.js';
import { FindExistingUserVerifiedAtUC } from './app/useCases/findExistingUserVerifiedAt.useCase.js';
import { FindUserByEmailUC } from './app/useCases/findByEmail.useCase.js';
import { FindUserByIdUC } from './app/useCases/findById.useCase.js';
import { GetUserProfilePhotoUC } from './app/useCases/getProfilePhoto.useCase.js';
import MailerModule from '../mailer/mailer.module.js';
import { Module } from '@nestjs/common';
import PGMainTypeOrmModule from '../database/typeorm/postgres/main/pgMainTypeOrm.module.js';
import PGMainTypeOrmUserRepository from './infra/adapters/pgMainTypeOrmUser.repository.js';
import { USER_REPOSITORY } from './app/ports/user.repository.port.js';
import UserController from './presentation/user.controller.js';
import { VerifyUserEmailUC } from './app/useCases/verifyEmail.useCase.js';

@Module({
  controllers: [UserController],
  exports: [
    FindUserByEmailUC,
    FindUserByIdUC,
    FindExistingUserVerifiedAtUC,
    USER_REPOSITORY,
  ],
  imports: [BucketModule, MailerModule, PGMainTypeOrmModule],
  providers: [
    CreateUserUC,
    FindUserByEmailUC,
    FindUserByIdUC,
    FindExistingUserVerifiedAtUC,
    GetUserProfilePhotoUC,
    VerifyUserEmailUC,
    { provide: USER_REPOSITORY, useClass: PGMainTypeOrmUserRepository },
  ],
})
export default class UserModule {}
