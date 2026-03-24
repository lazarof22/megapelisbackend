import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { SeriesService } from './series.service';
import { CreateSerieDto } from './dto/create-serie.dto';

@Controller('series')
export class SeriesController {

  constructor(private readonly seriesService: SeriesService) {}

  // Crear serie
  @Post()
  create(@Body() createSerieDto: CreateSerieDto) {
    return this.seriesService.create(createSerieDto);
  }

  // Obtener todas las series
  @Get()
  findAll() {
    return this.seriesService.findAll();
  }

  // Obtener una serie por ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.seriesService.findOne(id);
  }

  // Actualizar serie
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateSerieDto>,
  ) {
    return this.seriesService.update(id, updateData);
  }

  // Eliminar serie
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.seriesService.remove(id);
  }

}