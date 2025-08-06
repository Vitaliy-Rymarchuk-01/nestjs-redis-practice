import { Injectable } from '@nestjs/common';
import { IProductRepository } from './interfaces/product-repository.interface';
import { PrismaService } from 'src/providers/db/prisma/prisma.service';
import { Prisma, Product } from 'prisma/generated';

@Injectable()
export class ProductsRepository implements IProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Product[] | null> {
    return await this.prisma.product.findMany();
  }

  async findByQueryParams(
    filters: Prisma.ProductWhereInput,
  ): Promise<Product | Product[] | null> {
    return this.prisma.product.findMany({
      where: filters,
      orderBy: { price: 'asc' },
    });
  }
}
