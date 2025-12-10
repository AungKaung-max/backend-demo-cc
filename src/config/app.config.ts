import { registerAs } from '@nestjs/config';

export interface AppConfig {
  nodeEnv: string;
  port: number;
  globalPrefix: string | null;
  sevalla: {
    projectId: string;
    apiKey: string;
  };
}

export default registerAs<AppConfig>('app', () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.APP_PORT ?? 3000),
  globalPrefix: process.env.GLOBAL_PREFIX?.trim() || null,
  sevalla: {
    projectId: process.env.SEVALLA_PROJECT_ID ?? '',
    apiKey: process.env.SEVALLA_API_KEY ?? '',
  },
}));
