import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { JuegosService } from './juegos.service';
import { JuegosController } from './juegos.controller';
import { Juego, JuegoSchema } from './schema/juegos.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Juego.name, schema: JuegoSchema }
    ])
  ],
  controllers: [JuegosController],
  providers: [JuegosService],
})
export class JuegosModule {}