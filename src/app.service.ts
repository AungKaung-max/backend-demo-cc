import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from './config/app.config';
import { DatabaseConfig } from './config/database.config';
import { SevallaConfig } from './config/sevalla.config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getHealthSummary() {
    const appConfig = this.configService.get<AppConfig>('app');
    const databaseConfig = this.configService.get<DatabaseConfig>('database');
    const sevallaConfig = this.configService.get<SevallaConfig>('sevalla');

    return {
      status: 'ok',
      environment: appConfig?.nodeEnv ?? 'unknown',
      sql: {
        dialect: databaseConfig?.sql.dialect ?? 'not-configured',
        host: databaseConfig?.sql.host ?? 'not-configured',
        database: databaseConfig?.sql.database ?? 'not-configured',
      },
      sevalla: {
        projectId: sevallaConfig?.projectId ?? 'not-configured',
        apiKeyPresent: Boolean(sevallaConfig?.apiKey),
      },
    };
  }
}
