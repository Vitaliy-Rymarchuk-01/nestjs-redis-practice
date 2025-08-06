import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { IProductRepositoryToken } from './interfaces/product-repository.token';
import { ProductsRepository } from './products.repository';

@Module({
  controllers: [ProductsController],
  providers: [
    ProductsService,
    {
      provide: IProductRepositoryToken,
      useClass: ProductsRepository,
    },
  ],
  exports: [ProductsService]
})
export class ProductsModule {}
