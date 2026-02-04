import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Create app
  const app = await NestFactory.create(AppModule);
  
  // Get configservice
  const configService = app.get(ConfigService);

  // Create validation pipe
  app.useGlobalPipes(new ValidationPipe());

  // Start server
  await app.listen(configService.get<number>("app.port") ?? 8000);
}
bootstrap();
