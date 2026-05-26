import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bookmark } from '../../entities/bookmark.entity';
import { Beer } from '../../entities/beer.entity';

export interface BookmarkResult {
  bookmark: Bookmark;
  alreadySaved: boolean;
}

@Injectable()
export class BookmarksService {
  constructor(
    @InjectRepository(Bookmark)
    private readonly bookmarksRepository: Repository<Bookmark>,
    @InjectRepository(Beer)
    private readonly beersRepository: Repository<Beer>,
  ) {}

  async findAllByUser(userId: string): Promise<Bookmark[]> {
    return this.bookmarksRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async create(userId: string, beerId: string): Promise<BookmarkResult> {
    const beer = await this.beersRepository.findOne({ where: { id: beerId } });
    if (!beer) {
      throw new NotFoundException(`Beer ${beerId} not found`);
    }

    const existing = await this.bookmarksRepository.findOne({
      where: { userId, beerId },
    });
    if (existing) {
      return { bookmark: existing, alreadySaved: true };
    }

    const bookmark = this.bookmarksRepository.create({ userId, beerId });
    await this.bookmarksRepository.save(bookmark);
    return { bookmark, alreadySaved: false };
  }

  async remove(userId: string, beerId: string): Promise<void> {
    const bookmark = await this.bookmarksRepository.findOne({
      where: { userId, beerId },
    });
    if (!bookmark) {
      throw new NotFoundException(`Bookmark for beer ${beerId} not found`);
    }
    await this.bookmarksRepository.remove(bookmark);
  }
}
