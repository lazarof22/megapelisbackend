import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Pedido extends Document {

  @Prop({ required: true })
  nombreCliente: string;

  @Prop({ required: true })
  telefono: string;

  @Prop({ type: Array, required: true })
  contenidos: any[];

  @Prop({ required: true })
  precioTotal: number;

  @Prop({ default: Date.now })
  fecha: Date;
}

export const PedidoSchema = SchemaFactory.createForClass(Pedido);