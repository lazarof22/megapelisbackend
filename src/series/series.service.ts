import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Serie } from './schema/serie.schema';
import { CreateSerieDto } from './dto/create-serie.dto';

@Injectable()
export class SeriesService {

  constructor(
    @InjectModel(Serie.name)
    private serieModel: Model<Serie>,
  ) { }

  // Crear serie
  async create(createSerieDto: CreateSerieDto): Promise<Serie> {
    const nuevaSerie = new this.serieModel(createSerieDto);
    return nuevaSerie.save();
  }

  // Obtener todas las series
  async findAll(): Promise<Serie[]> {
    return this.serieModel
      .find()
      .sort({ fechaAgregado: -1 })
      .exec();
  }

  // Obtener una serie por ID
  async findOne(id: string): Promise<Serie> {
    const serie = await this.serieModel.findById(id).exec();

    if (!serie) {
      throw new NotFoundException('Serie no encontrada');
    }

    return serie;
  }

  // Actualizar serie
  async update(id: string, updateData: Partial<CreateSerieDto>): Promise<Serie> {

    const serie = await this.serieModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true },
    ).exec();

    if (!serie) {
      throw new NotFoundException('Serie no encontrada');
    }

    return serie;
  }

  // Eliminar serie
  async remove(id: string): Promise<{ message: string }> {

    const serie = await this.serieModel.findByIdAndDelete(id).exec();

    if (!serie) {
      throw new NotFoundException('Serie no encontrada');
    }

    return { message: 'Serie eliminada correctamente' };
  }

}