import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './models/products/products.module';
import { PrismaService } from './providers/db/prisma/prisma.service';
import { PrismaModule } from './providers/db/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { RedisModule } from './providers/cache/redis/redis.module';
import { PopularModule } from './models/popular/popular.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ProductsModule,
    PrismaModule,
    RedisModule,
    PopularModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
