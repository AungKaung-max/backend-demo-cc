import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  const globalPrefix = config.get<string | null>('app.globalPrefix');
  if (globalPrefix) {
    app.setGlobalPrefix(globalPrefix);
  }

  const port = config.get<number>('app.port') ?? 3000;
  await app.listen(port);

  const nodeEnv = config.get<string>('app.nodeEnv') ?? 'development';
  const baseUrl = `http://localhost:${port}`;
  // Provide clear startup signal for each environment
  console.log(`Application running in ${nodeEnv} mode on ${baseUrl}`);
}

bootstrap();
