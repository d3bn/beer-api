import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { BookmarksService } from './bookmarks.service';
import { Bookmark } from '../../entities/bookmark.entity';
import { Beer } from '../../entities/beer.entity';

describe('BookmarksService', () => {
  let service: BookmarksService;
  let bookmarksRepo: Repository<Bookmark>;
  let beersRepo: Repository<Beer>;

  const mockBookmark = { id: 'b1', userId: 'u1', beerId: 'be1' } as Bookmark;
  const mockBeer = { id: 'be1', name: 'Beer 1' } as Beer;

  const mockBookmarksRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn().mockReturnValue(mockBookmark),
    save: jest.fn(),
    remove: jest.fn(),
  };

  const mockBeersRepo = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookmarksService,
        { provide: getRepositoryToken(Bookmark), useValue: mockBookmarksRepo },
        { provide: getRepositoryToken(Beer), useValue: mockBeersRepo },
      ],
    }).compile();

    service = module.get<BookmarksService>(BookmarksService);
    bookmarksRepo = module.get<Repository<Bookmark>>(
      getRepositoryToken(Bookmark),
    );
    beersRepo = module.get<Repository<Beer>>(getRepositoryToken(Beer));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAllByUser', () => {
    it('should return user bookmarks', async () => {
      mockBookmarksRepo.find.mockResolvedValue([mockBookmark]);
      const result = await service.findAllByUser('u1');
      expect(result).toEqual([mockBookmark]);
      expect(bookmarksRepo.find).toHaveBeenCalledWith({
        where: { userId: 'u1' },
        order: { createdAt: 'DESC' },
      });
    });
  });

  describe('create', () => {
    it('should create a new bookmark if beer exists and not already bookmarked', async () => {
      mockBeersRepo.findOne.mockResolvedValue(mockBeer);
      mockBookmarksRepo.findOne.mockResolvedValue(null);
      mockBookmarksRepo.save.mockResolvedValue(mockBookmark);

      const result = await service.create('u1', 'be1');

      expect(result).toEqual({ bookmark: mockBookmark, alreadySaved: false });
      expect(bookmarksRepo.create).toHaveBeenCalledWith({
        userId: 'u1',
        beerId: 'be1',
      });
      expect(bookmarksRepo.save).toHaveBeenCalled();
    });

    it('should return alreadySaved if bookmark already exists', async () => {
      mockBeersRepo.findOne.mockResolvedValue(mockBeer);
      mockBookmarksRepo.findOne.mockResolvedValue(mockBookmark);

      const result = await service.create('u1', 'be1');

      expect(result).toEqual({ bookmark: mockBookmark, alreadySaved: true });
      expect(bookmarksRepo.save).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException if beer does not exist', async () => {
      mockBeersRepo.findOne.mockResolvedValue(null);
      await expect(service.create('u1', 'invalid')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('should remove bookmark if it exists', async () => {
      mockBookmarksRepo.findOne.mockResolvedValue(mockBookmark);
      await service.remove('u1', 'be1');
      expect(bookmarksRepo.remove).toHaveBeenCalledWith(mockBookmark);
    });

    it('should throw NotFoundException if bookmark not found', async () => {
      mockBookmarksRepo.findOne.mockResolvedValue(null);
      await expect(service.remove('u1', 'be1')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
