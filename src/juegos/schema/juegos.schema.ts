import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Juego {

  @Prop()
  nombre: string;

  @Prop()
  genero: string;

  @Prop()
  sinopsis: string;

  @Prop()
  pesoGB: number;

  @Prop()
  precio: number;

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

export const JuegoSchema = SchemaFactory.createForClass(Juego);