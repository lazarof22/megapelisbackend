import { IsString, IsNumber, IsBoolean, IsOptional } from 'class-validator';

export class CreateJuegoDto {

  @IsString()
  nombre: string;

  @IsString()
  genero: string;

  @IsString()
  sinopsis: string;

  @IsNumber()
  pesoGB: number;

  @IsNumber()
  precio: number;

  @IsString()
  poster: string;

  @IsString()
  banner: string;

  @IsNumber()
  year: number;

  @IsOptional()
  @IsBoolean()
  destacado?: boolean;

}