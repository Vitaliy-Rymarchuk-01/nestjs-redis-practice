import { Inject, Injectable, Logger } from '@nestjs/common';
import { IProductRepository } from './interfaces/product-repository.interface';
import { IProductRepositoryToken } from './interfaces/product-repository.token';
import { Prisma } from 'prisma/generated';
import { QueryProductDto } from './dto/query-product.dto';
import Redis from 'ioredis';
import { REDIS_CLIENT } from 'src/providers/cache/redis/provider.module';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(
    @Inject(IProductRepositoryToken)
    private readonly productsRepository: IProductRepository,
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
  ) {}

  async findByQueryParams(dto: QueryProductDto) {
    const cacheKey = `search:cache:${JSON.stringify(dto)}`;

    const cachedData = await this.redis.get(cacheKey);

    if (cachedData) {
      this.logger.log('Data successfully get from redis');
      return JSON.parse(cachedData);
    }

    const where: Prisma.ProductWhereInput = {
      ...(dto.inStock !== undefined && { inStock: Boolean(dto.inStock) }),
      ...(dto.name !== undefined && { name: dto.name }),
      ...(dto.maxPrice !== undefined || dto.minPrice !== undefined
        ? {
            price: {
              ...(dto.minPrice !== undefined && { gte: Number(dto.minPrice) }),
              ...(dto.maxPrice !== undefined && { lte: Number(dto.maxPrice) }),
            },
          }
        : {}),
    };

    const products = await this.productsRepository.findByQueryParams(where);

    await this.redis.set(cacheKey, JSON.stringify(products), 'EX', 60 * 10);
    await this.redis.zincrby('search:popular', 1, cacheKey);

    return products;
  }
}
