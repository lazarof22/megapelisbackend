import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Pedido } from "./schema/pedido.schema";
import { PeliculasService } from "src/peliculas/peliculas.service";

@Injectable()
export class PedidosService {

    constructor(
        @InjectModel(Pedido.name) private pedidoModel: Model<Pedido>,
        private peliculasService: PeliculasService
    ) { }

    async create(data: any) {
        const pedido = await this.pedidoModel.create(data);
        for (const item of data.items) {
            if (item.tipo === 'pelicula') {
                await this.peliculasService.aumentarPopularidad(item.id);
            }
        }
        return pedido;
    }

    async obtenerPedidos(): Promise<Pedido[]> {
        return this.pedidoModel.find().sort({ fecha: -1 });
    }

    async obtenerPedido(id: string): Promise<Pedido | null> {
        return this.pedidoModel.findById(id);
    }

    async eliminarPedido(id: string) {
        return this.pedidoModel.findByIdAndDelete(id);
    }

}