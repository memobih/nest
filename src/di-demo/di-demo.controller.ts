import { Controller, Get, Inject } from '@nestjs/common';

@Controller('di-demo')
export class DiDemoController {
  constructor(
    @Inject('CONFIG_VALUE') private readonly config: any,
    @Inject('LOGGER_SERVICE') private readonly logger: any,
    @Inject('DATABASE_CONNECTION') private readonly dbConnection: string,
  ) {}

  @Get()
  getDemo() {
    this.logger.log('DI Demo endpoint called');
    return {
      config: this.config,
      dbConnection: this.dbConnection,
    };
  }
}
