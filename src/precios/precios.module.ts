import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Precio, PrecioSchema } from './schema/precio.schema';
import { PrecioService } from './precios.service';
import { PrecioController } from './precios.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Precio.name, schema: PrecioSchema }
    ])
  ],
  controllers: [PrecioController],
  providers: [PrecioService],
  exports: [PrecioService]
})
export class PrecioModule {}