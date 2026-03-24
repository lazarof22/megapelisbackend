import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Precio } from './schema/precio.schema';
import { Model } from 'mongoose';

@Injectable()
export class PrecioService {

    constructor(
        @InjectModel(Precio.name) private precioModel: Model<Precio>,
    ) { }

    // 🟢 Crear precios
    async create(data: Partial<Precio>) {
        const nuevo = new this.precioModel(data);
        return nuevo.save();
    }

    async findOrCreate() {
        let precios = await this.precioModel.findOne();

        if (!precios) {
            precios = await this.precioModel.create({
                precioPeliculas: 30,
                precioSeries: 50,
                precioJuegos: 150
            });
        }

        return precios;
    }

    // ✏️ Actualizar
    async update(id: string, data: Partial<Precio>) {
        const updated = await this.precioModel.findByIdAndUpdate(
            id,
            data,
            { new: true } // ⚠️ puedes cambiar luego a returnDocument si quieres
        );

        if (!updated) {
            throw new NotFoundException('Precio no encontrado');
        }

        return updated;
    }

    // ❌ Eliminar
    async remove(id: string) {
        const deleted = await this.precioModel.findByIdAndDelete(id);

        if (!deleted) {
            throw new NotFoundException('Precio no encontrado');
        }

        return { message: 'Precio eliminado' };
    }
}