import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PeliculasController } from './peliculas.controller';
import { PeliculasService } from './peliculas.service';

import { Pelicula, PeliculaSchema } from './schema/pelicula.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pelicula.name, schema: PeliculaSchema }
    ])
  ],
  controllers: [PeliculasController],
  providers: [PeliculasService],
  exports: [PeliculasService]
})
export class PeliculasModule {}