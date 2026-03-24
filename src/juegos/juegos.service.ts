import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Juego } from './schema/juegos.schema';
import { CreateJuegoDto } from './dto/create-juegos.dto';

@Injectable()
export class JuegosService {

  constructor(
    @InjectModel(Juego.name)
    private juegoModel: Model<Juego>,
  ) {}

  // Crear Juego
  async create(createJuegoDto: CreateJuegoDto): Promise<Juego> {
    const nuevoJuego = new this.juegoModel(createJuegoDto);
    return nuevoJuego.save();
  }

  // Obtener todos los juegos
  async findAll(): Promise<Juego[]> {
    return this.juegoModel
      .find()
      .sort({ fechaAgregado: -1 })
      .exec();
  }

  // Obtener un juego por ID
  async findOne(id: string): Promise<Juego> {
    const juego = await this.juegoModel.findById(id).exec();

    if (!juego) {
      throw new NotFoundException('El juego no ha sido encontrado');
    }

    return juego;
  }

  // Actualizar juego
  async update(id: string, updateData: Partial<CreateJuegoDto>): Promise<Juego> {

    const juego = await this.juegoModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true },
    ).exec();

    if (!juego) {
      throw new NotFoundException('El juego no ha sido encontrado');
    }

    return juego;
  }

  // Eliminar juego
  async remove(id: string): Promise<{ message: string }> {

    const juego = await this.juegoModel.findByIdAndDelete(id).exec();

    if (!juego) {
      throw new NotFoundException('El juego no ha sido encontrado');
    }

    return { message: 'Juego eliminado correctamente' };
  }

}