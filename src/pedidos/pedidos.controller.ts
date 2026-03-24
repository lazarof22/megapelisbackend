import { Controller, Post, Body, Get, Param, Delete, UseGuards } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('pedidos')
export class PedidosController {

    constructor(private readonly pedidosService: PedidosService) { }

    @Post()
    crearPedido(@Body() createPedidoDto: CreatePedidoDto) {
        return this.pedidosService.create(createPedidoDto);
    }

    @Get()
    obtenerPedidos() {
        return this.pedidosService.obtenerPedidos();
    }

    @Get(':id')
    obtenerPedido(@Param('id') id: string) {
        return this.pedidosService.obtenerPedido(id);
    }
    
    @Delete(':id')
    eliminarPedido(@Param('id') id: string) {
        return this.pedidosService.eliminarPedido(id);
    }

}