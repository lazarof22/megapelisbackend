import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { JuegosService } from './juegos.service';
import { CreateJuegoDto } from './dto/create-juegos.dto';

@Controller('juegos')
export class JuegosController {

  constructor(private readonly juegosService: JuegosService) {}

  // Crear juego
  @Post()
  create(@Body() createJuegoDto: CreateJuegoDto) {
    return this.juegosService.create(createJuegoDto);
  }

  // Obtener todas los juegos
  @Get()
  findAll() {
    return this.juegosService.findAll();
  }

  // Obtener un juego por ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.juegosService.findOne(id);
  }

  // Actualizar juego
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateJuegoDto>,
  ) {
    return this.juegosService.update(id, updateData);
  }

  // Eliminar serie
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.juegosService.remove(id);
  }

}