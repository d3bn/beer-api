import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Request,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { BookmarksService, BookmarkResult } from './bookmarks.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Bookmark } from '../../entities/bookmark.entity';
import { User } from '../../entities/user.entity';

@ApiTags('bookmarks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('bookmarks')
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}

  @Get()
  @ApiOperation({ summary: "Get the authenticated user's bookmarks" })
  @ApiResponse({ status: 200, description: 'List of bookmarked beers' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  findAll(@Request() req: { user: User }): Promise<Bookmark[]> {
    return this.bookmarksService.findAllByUser(req.user.id);
  }

  @Post(':beerId')
  @ApiOperation({ summary: 'Bookmark a beer' })
  @ApiParam({ name: 'beerId', description: 'Beer UUID' })
  @ApiResponse({ status: 201, description: 'Beer bookmarked' })
  @ApiResponse({ status: 200, description: 'Beer was already bookmarked' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Beer not found' })
  create(
    @Param('beerId') beerId: string,
    @Request() req: { user: User },
  ): Promise<BookmarkResult> {
    return this.bookmarksService.create(req.user.id, beerId);
  }

  @Delete(':beerId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove a bookmark' })
  @ApiParam({ name: 'beerId', description: 'Beer UUID' })
  @ApiResponse({ status: 204, description: 'Bookmark removed' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Bookmark not found' })
  remove(
    @Param('beerId') beerId: string,
    @Request() req: { user: User },
  ): Promise<void> {
    return this.bookmarksService.remove(req.user.id, beerId);
  }
}
