import { Inject } from '@nestjs/common';
import User from '../../domain/entities/user.entity.js';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../ports/user.repository.port.js';

export class FindUserByEmailUC {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(user: User): Promise<User | null> {
    const userFromRepo = await this.userRepository.findByEmail(
      User.toFindByEmail(user.getEmail().getValue()),
    );

    return userFromRepo;
  }
}
