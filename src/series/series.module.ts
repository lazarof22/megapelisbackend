import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { SeriesService } from './series.service';
import { SeriesController } from './series.controller';
import { Serie, SerieSchema } from './schema/serie.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Serie.name, schema: SerieSchema }
    ])
  ],
  controllers: [SeriesController],
  providers: [SeriesService],
})
export class SeriesModule {}