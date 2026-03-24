import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Pelicula {

  @Prop()
  nombre: string;

  @Prop()
  genero: string;

  @Prop()
  sinopsis: string;

  @Prop()
  imdbRating: number;

  @Prop()
  pesoGB: number;

  @Prop()
  poster: string;

  @Prop()
  banner: string;

  @Prop()
  year: number;

  @Prop({ default: false })
  destacado: boolean;

  @Prop({ default: 0 })
  popularidad: number;

  @Prop({ default: Date.now })
  fechaAgregado: Date;

}

export const PeliculaSchema = SchemaFactory.createForClass(Pelicula);