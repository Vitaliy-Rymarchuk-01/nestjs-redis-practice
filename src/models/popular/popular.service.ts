import Redis from 'ioredis';
import { REDIS_CLIENT } from 'src/providers/cache/redis/provider.module';
import { ProductsService } from '../products/products.service';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class PopularService {
  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    private readonly productsService: ProductsService,
  ) {}

  async precachePopularQueries() {
    const popularQueriesRaw = await this.redis.zrange(
      'search:popular',
      0,
      -1,
      'WITHSCORES',
    );

    const popularQueries: { queryStr: string; score: number }[] = [];
    for (let i = 0; i < popularQueriesRaw.length; i += 2) {
      popularQueries.push({
        queryStr: popularQueriesRaw[i],
        score: Number(popularQueriesRaw[i + 1]),
      });
    }

    for (const entry of popularQueries) {
      const key = `search:cache:${entry.queryStr}`;
      const cached = await this.redis.get(key);
      if (!cached) {
        try {
          const query = JSON.parse(entry.queryStr);
          const results = await this.productsService.findByQueryParams(query);
          await this.redis.set(key, JSON.stringify(results), 'EX', 600);
        } catch (err) {
          console.error(`Error precaching query ${entry.queryStr}:`, err);
        }
      }
    }

    return { message: 'Precached popular queries' };
  }

  async getStats() {
   
    const zsetKey = `search:popular`;

    const topQueriesRaw = await this.redis.zrevrange(
      zsetKey,
      0,
      9,
      'WITHSCORES',
    );

    console.log(topQueriesRaw);

    const topQueries: { queryStr: string; score: number }[] = [];
    for (let i = 0; i < topQueriesRaw.length; i += 2) {
      topQueries.push({
        queryStr: topQueriesRaw[i],
        score: Number(topQueriesRaw[i + 1]),
      });
    }

    return topQueries;
  }

  async invalidateCache(queryStr: string) {
    const key = `search:cache:${queryStr}`;
    const result = await this.redis.del(key);
    return result > 0
      ? { message: `Cache with key: products:cache:${queryStr} was deleted` }
      : { message: 'Cache not found' };
  }
}
