import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Precio {

    @Prop()
    precioPeliculas: number;

    @Prop()
    precioSeries: number;

    @Prop()
    precioJuegos: number;

}

export const PrecioSchema = SchemaFactory.createForClass(Precio);