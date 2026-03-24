import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

// 🔹 Módulos de negocio
import { PeliculasModule } from './peliculas/peliculas.module';
import { SeriesModule } from './series/series.module';
import { JuegosModule } from './juegos/juegos.module';
import { PedidosModule } from './pedidos/pedidos.module';
import { AuthModule } from './auth/auth.module';
import { PrecioModule } from './precios/precios.module';

// 🔹 Integraciones externas
import { TelegramModule } from './telegram/telegram.module';

@Module({
  imports: [

    // 🔧 Configuración global (.env)
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),

    // 🗄️ Base de datos
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost/megapelistv'),

    // 🎬 Módulos principales
    PeliculasModule,
    SeriesModule,
    JuegosModule,
    PrecioModule,

    // 🛒 Lógica de negocio
    PedidosModule,

    // 🔐 Autenticación
    AuthModule,

    // 🤖 Integraciones
    TelegramModule,

  ],
})
export class AppModule { }