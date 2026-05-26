import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Beer } from '../../entities/beer.entity';
import { BeersService } from './beers.service';
import { BeersController } from './beers.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Beer])],
  providers: [BeersService],
  controllers: [BeersController],
  exports: [BeersService],
})
export class BeersModule {}
