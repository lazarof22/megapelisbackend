import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Serie {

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

  @Prop()
  temporada: number;

  @Prop({ default: false })
  destacado: boolean;

  @Prop({ default: 0 })
  popularidad: number;

  @Prop({ default: Date.now })
  fechaAgregado: Date;

}

export const SerieSchema = SchemaFactory.createForClass(Serie);