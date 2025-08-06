import { Controller, Post, Get, Delete, Query } from '@nestjs/common';
import { PopularService } from './popular.service';

@Controller()
export class PopularController {
  constructor(private readonly popularService: PopularService) {}

  @Post('/precache')
  async precachePopularQueries() {
    return this.popularService.precachePopularQueries();
  }

  @Get('/stats')
  async getStats() {
    return this.popularService.getStats();
  }

  @Delete('/cache')
  async invalidateCache(@Query() query: unknown) {
    if (!query) {
      return { error: 'Query parameter "q" is required' };
    }
    return this.popularService.invalidateCache(JSON.stringify(query));
  }
}
