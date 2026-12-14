import { IsPublic } from '../../auth/infra/isPublic.decorator.js';
import {
  Controller,
  Get,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';

@Controller('health')
export default class AppController {
  private readonly logger = new Logger(AppController.name);

  @IsPublic(true)
  @Get()
  public health(): { health: boolean } {
    try {
      return { health: true };
    } catch (error) {
      this.logger.error(error);

      throw new InternalServerErrorException(undefined, { cause: error });
    }
  }
}
