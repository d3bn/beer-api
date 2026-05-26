import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BeersService, PaginatedBeers } from './beers.service';
import { BeerQueryDto } from './dto/beer-query.dto';

@ApiTags('beers')
@Controller('beers')
export class BeersController {
  constructor(private readonly beersService: BeersService) {}

  @Get()
  @ApiOperation({
    summary: 'List all available beers',
    description:
      'Public endpoint — no authentication required. Supports filtering by type and country, with pagination.',
  })
  @ApiResponse({ status: 200, description: 'Paginated list of beers' })
  findAll(@Query() query: BeerQueryDto): Promise<PaginatedBeers> {
    return this.beersService.findAll(query);
  }
}
