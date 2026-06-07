import { Module } from '@nestjs/common';
import { DiDemoController } from './di-demo.controller';
import { ConsoleLoggerService } from './console-logger.service';

@Module({
  controllers: [DiDemoController],
  providers: [
    {
      provide: 'CONFIG_VALUE',
      useValue: {
        apiUrl: 'http://localhost:4000',
        timeout: 5000,
      },
    },
    {
      provide: 'LOGGER_SERVICE',
      useClass: ConsoleLoggerService,
    },
    {
      provide: 'DATABASE_CONNECTION',
      useFactory: () => {
        const isProd = false;
        return isProd ? 'PRODUCTION_MOCK_DB' : 'DEVELOPMENT_MOCK_DB';
      },
    },
  ],
})
export class DiDemoModule {}
