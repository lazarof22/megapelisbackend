import { IsString, IsNumber, IsBoolean, IsOptional } from 'class-validator';

export class CreatePrecioDto {

    @IsNumber()
    precioPeliculas: number;

    @IsNumber()
    precioSeries: number;

    @IsNumber()
    precioJuegos: number;

}