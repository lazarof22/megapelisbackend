import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Pelicula } from './schema/pelicula.schema';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';

@Injectable()
export class PeliculasService {

  constructor(
    @InjectModel(Pelicula.name)
    private peliculaModel: Model<Pelicula>
  ) { }

  async create(data: CreatePeliculaDto) {
    return this.peliculaModel.create(data);
  }

  async findAll() {
    return this.peliculaModel.find().sort({ year: -1 });
  }

  async findOne(id: string) {
    return this.peliculaModel.findById(id);
  }

  async findByGenero(genero: string) {
    return this.peliculaModel.find({ genero });
  }

  async getDestacadas() {
    return this.peliculaModel.find({ destacado: true }).limit(10);
  }

  async getNuevas() {
    return this.peliculaModel
      .find()
      .sort({ fechaAgregado: -1 })
      .limit(10);
  }

  async getTendencias() {
    return this.peliculaModel
      .find()
      .sort({ popularidad: -1 })
      .limit(10);
  }

  async getByGenero(genero: string) {
    return this.peliculaModel.find({ genero }).limit(20);
  }

  async aumentarPopularidad(id: string) {
    return this.peliculaModel.findByIdAndUpdate(
      id,
      { $inc: { popularidad: 1 } },
      { new: true }
    );
  }

  // Actualizar serie
  async update(id: string, updateData: Partial<CreatePeliculaDto>): Promise<Pelicula> {

    const pelicula = await this.peliculaModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true },
    ).exec();

    if (!pelicula) {
      throw new NotFoundException('Película no encontrada');
    }

    return pelicula;
  }

  async remove(id: string) {
    return this.peliculaModel.findByIdAndDelete(id);
  }

}