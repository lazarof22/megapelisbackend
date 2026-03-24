import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards, Patch } from '@nestjs/common';

import { PeliculasService } from './peliculas.service';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { AuthGuard } from '@nestjs/passport/dist/auth.guard';

@Controller('peliculas')
export class PeliculasController {

  constructor(private readonly peliculasService: PeliculasService) { }

  // Obtener todas las películas (catálogo público)
  @Get()
  getAll() {
    return this.peliculasService.findAll();
  }

  // Obtener una película por id
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.peliculasService.findOne(id);
  }

  // Filtrar por género
  @Get('genero/:genero')
  getByGenero(@Param('genero') genero: string) {
    return this.peliculasService.findByGenero(genero);
  }

  @Get('destacadas')
  getDestacadas() {
    return this.peliculasService.getDestacadas();
  }

  @Get('nuevas')
  getNuevas() {
    return this.peliculasService.getNuevas();
  }

  @Get('tendencias')
  getTendencias() {
    return this.peliculasService.getTendencias();
  }

  // Crear película (panel admin)
  @Post()
  create(@Body() body: CreatePeliculaDto) {
    return this.peliculasService.create(body);
  }

  // Actualizar serie
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreatePeliculaDto>,
  ) {
    return this.peliculasService.update(id, updateData);
  }

  // Eliminar película
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.peliculasService.remove(id);
  }

}