import { registerAs } from '@nestjs/config';
import { Dialect } from 'sequelize';

export interface SqlConfig {
  dialect: Dialect;
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  logging: boolean;
}

export interface DatabaseConfig {
  sql: SqlConfig;
}

export default registerAs<DatabaseConfig>('database', () => ({
  sql: {
    dialect: (process.env.SQL_DIALECT as Dialect) ?? 'postgres',
    host: process.env.SQL_HOST ?? 'localhost',
    port: Number(process.env.SQL_PORT ?? 5432),
    username: process.env.SQL_USERNAME ?? 'postgres',
    password: process.env.SQL_PASSWORD ?? '',
    database: process.env.SQL_DATABASE ?? 'app',
    logging: process.env.SQL_LOGGING === 'true',
  },
}));
