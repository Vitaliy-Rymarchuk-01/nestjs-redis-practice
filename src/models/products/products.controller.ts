import { Controller, Get, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { QueryProductDto } from './dto/query-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('/search')
  async findByQueryParams(
    @Query()
    queryFilters: QueryProductDto,
  ) {
    return this.productsService.findByQueryParams(queryFilters);
  }
}
