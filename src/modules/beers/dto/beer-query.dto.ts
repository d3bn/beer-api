import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { BeerType } from '../../../entities/beer.entity';

export class BeerQueryDto {
  @ApiPropertyOptional({ enum: BeerType, description: 'Filter by beer type' })
  @IsOptional()
  @IsEnum(BeerType)
  type?: BeerType;

  @ApiPropertyOptional({ description: 'Filter by country of origin' })
  @IsOptional()
  country?: string;

  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20, minimum: 1, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;
}
