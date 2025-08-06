import { Module } from '@nestjs/common';
import { PopularService } from './popular.service';
import { PopularController } from './popular.controller';
import { ProductsModule } from '../products/products.module';



@Module({
  imports: [ProductsModule],
  controllers: [PopularController],
  providers: [PopularService],
})
export class PopularModule {}
