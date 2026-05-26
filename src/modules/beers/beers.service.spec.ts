import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BeersService } from './beers.service';
import { Beer, BeerType } from '../../entities/beer.entity';

describe('BeersService', () => {
  let service: BeersService;
  let repository: Repository<Beer>;

  const mockQueryBuilder = {
    where: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    take: jest.fn().mockReturnThis(),
    getManyAndCount: jest.fn(),
  };

  const mockRepository = {
    createQueryBuilder: jest.fn().mockReturnValue(mockQueryBuilder),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BeersService,
        {
          provide: getRepositoryToken(Beer),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<BeersService>(BeersService);
    repository = module.get<Repository<Beer>>(getRepositoryToken(Beer));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return paginated beers', async () => {
      const mockBeers = [{ id: '1', name: 'Beer 1' }] as Beer[];
      mockQueryBuilder.getManyAndCount.mockResolvedValue([mockBeers, 1]);

      const result = await service.findAll({ page: 1, limit: 10 });

      expect(result).toEqual({
        data: mockBeers,
        total: 1,
        page: 1,
        limit: 10,
        totalPages: 1,
      });
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'beer.isAvailable = :isAvailable',
        {
          isAvailable: true,
        },
      );
      expect(mockQueryBuilder.skip).toHaveBeenCalledWith(0);
      expect(mockQueryBuilder.take).toHaveBeenCalledWith(10);
    });

    it('should apply filters if provided', async () => {
      mockQueryBuilder.getManyAndCount.mockResolvedValue([[], 0]);

      await service.findAll({ type: BeerType.IPA, country: 'USA' });

      expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
        'beer.type = :type',
        { type: BeerType.IPA },
      );
      expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
        'LOWER(beer.country) LIKE LOWER(:country)',
        { country: '%USA%' },
      );
    });
  });
});
