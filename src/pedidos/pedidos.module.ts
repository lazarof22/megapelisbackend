import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Pedido, PedidoSchema } from "./schema/pedido.schema";
import { PeliculasModule } from "src/peliculas/peliculas.module";
import { PedidosService } from "./pedidos.service";
import { PedidosController } from "./pedidos.controller";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pedido.name, schema: PedidoSchema }
    ]),
    PeliculasModule
  ],
  controllers: [PedidosController],
  providers: [PedidosService]
})
export class PedidosModule {}