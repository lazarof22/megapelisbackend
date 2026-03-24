import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  // Habilitar CORS
  app.enableCors({
    origin: [
      'http://localhost:3000', // frontend nextjs
    ],
    methods: ['GET','POST','PUT','DELETE','PATCH'],
    credentials: true
  });

  // Puerto del backend
  await app.listen(4000);

  console.log("🚀 MegapelisTV Backend corriendo en:");
  console.log("http://localhost:4000");

}

bootstrap();