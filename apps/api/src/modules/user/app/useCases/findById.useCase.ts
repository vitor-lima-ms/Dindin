import { Inject } from '@nestjs/common';
import User from '../../domain/entities/user.entity.js';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../ports/user.repository.port.js';

export class FindUserByIdUC {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(user: User): Promise<User> {
    const userFromRepo = await this.userRepository.findById(
      User.toFindById(user.getId().getValue()),
    );

    return userFromRepo;
  }
}
