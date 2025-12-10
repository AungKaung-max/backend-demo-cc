import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import appConfig from './config/app.config';
import databaseConfig, { SqlConfig } from './config/database.config';
import sevallaConfig from './config/sevalla.config';
import { validationSchema } from './config/validation';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserEntity } from './database/entities/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [appConfig, databaseConfig, sevallaConfig],
      envFilePath: (() => {
        const nodeEnv = process.env.NODE_ENV?.trim();
        if (!nodeEnv) {
          return ['.env'];
        }
        const normalized = nodeEnv.toLowerCase();
        const candidates = [`.env.${normalized}`, '.env'];
        return candidates;
      })(),
      validationSchema,
    }),
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const sql = configService.getOrThrow<SqlConfig>('database.sql');
        return {
          dialect: sql.dialect,
          host: sql.host,
          port: sql.port,
          username: sql.username,
          password: sql.password,
          database: sql.database,
          autoLoadModels: true,
          synchronize: true,
          logging: sql.logging,
          models: [UserEntity],
        };
      },
    }),
    SequelizeModule.forFeature([UserEntity]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
