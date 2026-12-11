import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors({
    origin: (process.env.CORS_ORIGINS || 'https://agendamentos-plataforma.vercel.app').split(',').map((origin) => origin.trim()),
    credentials: true,                
  });

  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

 await app.listen(process.env.PORT || 3000);
}
bootstrap();
