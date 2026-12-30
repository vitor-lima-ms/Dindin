import { Cron } from '@nestjs/schedule';
import type { ICronPort } from '../../app/ports/cron.port.js';
import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../../../user/app/ports/user.repository.port.js';

@Injectable()
export default class NestCronAdapter implements ICronPort {
  private readonly logger = new Logger(NestCronAdapter.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  @Cron('0 */10 * * * *')
  public async deleteUnverifiedUsers(): Promise<void> {
    try {
      await this.userRepository.deleteUnverifiedUsers();
    } catch (error) {
      this.logger.error(error);
    }
  }
}
