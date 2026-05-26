import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Beer } from '../../entities/beer.entity';
import { BeerQueryDto } from './dto/beer-query.dto';

export interface PaginatedBeers {
  data: Beer[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class BeersService {
  constructor(
    @InjectRepository(Beer)
    private readonly beersRepository: Repository<Beer>,
  ) {}

  async findAll(query: BeerQueryDto): Promise<PaginatedBeers> {
    const { type, country, page = 1, limit = 20 } = query;

    const qb = this.beersRepository
      .createQueryBuilder('beer')
      .where('beer.isAvailable = :isAvailable', { isAvailable: true });

    if (type) {
      qb.andWhere('beer.type = :type', { type });
    }

    if (country) {
      qb.andWhere('LOWER(beer.country) LIKE LOWER(:country)', {
        country: `%${country}%`,
      });
    }

    qb.orderBy('beer.name', 'ASC')
      .skip((page - 1) * limit)
      .take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
