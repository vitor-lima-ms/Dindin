import { Controller, Get } from '@nestjs/common';

@Controller('health')
export default class AppController {
  @Get()
  public health(): { health: boolean } {
    return { health: true };
  }
}
