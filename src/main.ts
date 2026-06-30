import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  const frontendUrl = process.env.FRONTEND_URL || '';

  // Habilitar CORS
  app.enableCors({
    origin: [
      'http://localhost:3000', // frontend nextjs
      'https://megapelistv.vercel.app/',
      frontendUrl
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true
  });

  // Puerto del backend
  await app.listen(process.env.PORT || 4000);

  console.log("🚀 MegapelisTV Backend corriendo en:");
  console.log("http://localhost:4000");

}

bootstrap();