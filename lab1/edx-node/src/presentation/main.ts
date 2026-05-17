import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
  await app.listen(port);
  console.log(`Nest app listening on http://localhost:${port}`);
}

bootstrap().catch((e) => {
  console.error('Failed to start Nest app', e);
  process.exit(1);
});
