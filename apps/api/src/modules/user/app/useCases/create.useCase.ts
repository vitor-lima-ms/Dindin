import EmailAlreadyTakenError from '../errors/emailAlreadyTaken.error.js';
import EmailVerification from '../../../mailer/domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import { Transform } from 'class-transformer';
import User from '../../domain/entities/user.entity.js';
import {
  BUCKET_PORT,
  IBucketPort,
} from '../../../bucket/app/ports/bucket.port.js';
import {
  IMailerServicePort,
  MAILER_SERVICE,
} from '../../../mailer/app/ports/mailer.service.port.js';
import {
  IsBase64,
  IsEmail,
  Length,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../ports/user.repository.port.js';

export class CreateUserInputDTO {
  @IsEmail()
  @MaxLength(255)
  public email: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MinLength(2)
  @MaxLength(100)
  public firstName: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MinLength(2)
  @MaxLength(100)
  public lastName: string;

  @Length(6, 12)
  @Matches(
    /^(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z])(?=[^\d]*[\d])(?=[^!@#$%&*()_=+]*[!@#$%&*()_=+])/g,
  )
  public password: string;

  @IsBase64()
  @Matches(/^(iVBORw0KGgo)|^(\/9j\/)/g)
  @MaxLength(4_000_000)
  public profilePhoto: string;
}
export class CreateUserOutputDTO {
  constructor(
    public readonly createdAt: Date,
    public readonly email: string,
    public readonly firstName: string,
    public readonly id: string,
    public readonly lastName: string,
    public readonly updatedAt: Date,
  ) {}
}

export class CreateUserUC {
  constructor(
    @Inject(BUCKET_PORT)
    private readonly bucketAdapter: IBucketPort,
    @Inject(MAILER_SERVICE)
    private readonly mailerService: IMailerServicePort,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(dto: CreateUserInputDTO): Promise<CreateUserOutputDTO> {
    const userToCreate = User.toCreate(
      dto.email,
      dto.firstName,
      dto.lastName,
      dto.password,
    );

    const existingUser = await this.userRepository.findByEmail(
      User.toFindByEmail(userToCreate.getEmail().getValue()),
    );
    if (existingUser) throw new EmailAlreadyTakenError();

    await this.bucketAdapter.saveUserProfilePhoto(
      userToCreate,
      dto.profilePhoto,
    );

    const createdUser = await this.userRepository.create(userToCreate);

    await this.mailerService.sendEmailConfirmationMail(
      EmailVerification.toSendUserVerificationEmail(createdUser),
      userToCreate,
    );

    return new CreateUserOutputDTO(
      createdUser.getCreatedAt(),
      createdUser.getEmail().getValue(),
      createdUser.getFirstName().getValue(),
      createdUser.getId().getValue(),
      createdUser.getLastName().getValue(),
      createdUser.getUpdatedAt(),
    );
  }
}
