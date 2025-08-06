
import { Module, Global } from '@nestjs/common';
import { redisProvider } from './provider.module';


@Global()
@Module({
  providers: [redisProvider],
  exports: [redisProvider],
})
export class RedisModule {}
