import { IsString, IsNumber, IsBoolean, IsOptional } from 'class-validator';

export class CreateSerieDto {

  @IsString()
  nombre: string;

  @IsString()
  genero: string;

  @IsString()
  sinopsis: string;

  @IsNumber()
  imdbRating: number;

  @IsNumber()
  pesoGB: number;

  @IsString()
  poster: string;

  @IsString()
  banner: string;

  @IsNumber()
  year: number;

  @IsNumber()
  temporada: number;

  @IsOptional()
  @IsBoolean()
  destacado?: boolean;

}