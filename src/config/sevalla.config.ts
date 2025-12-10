import { registerAs } from '@nestjs/config';

export interface SevallaConfig {
  projectId: string;
  apiKey: string;
}

export default registerAs<SevallaConfig>('sevalla', () => ({
  projectId: process.env.SEVALLA_PROJECT_ID ?? '',
  apiKey: process.env.SEVALLA_API_KEY ?? '',
}));
