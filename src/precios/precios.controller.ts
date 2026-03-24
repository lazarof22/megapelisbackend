import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PrecioService } from './precios.service';
import { Precio } from './schema/precio.schema';

@Controller('precios')
export class PrecioController {

    constructor(private readonly precioService: PrecioService) { }

    // 🟢 Crear precios
    @Post()
    create(@Body() body: Partial<Precio>) {
        return this.precioService.create(body);
    }

    // 🔍 Obtener uno (principal)
    @Get()
    findOne() {
        return this.precioService.findOrCreate();
    }

    // ✏️ Actualizar
    @Patch(':id')
    update(@Param('id') id: string, @Body() body: Partial<Precio>) {
        return this.precioService.update(id, body);
    }

    // ❌ Eliminar
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.precioService.remove(id);
    }
}