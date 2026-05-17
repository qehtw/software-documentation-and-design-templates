import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
  // configure EJS view engine
  app.setBaseViewsDir(join(__dirname, 'views'));
  app.setViewEngine('ejs');
  await app.listen(port);
  console.log(`Nest app listening on http://localhost:${port}`);
}

bootstrap().catch((e) => {
  console.error('Failed to start Nest app', e);
  process.exit(1);
});
