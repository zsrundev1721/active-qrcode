import { Module } from '@nestjs/common';
import { DisturlController } from './disturl.controller';
import { DisturInterceptor } from './distur.interceptor';

@Module({
  imports: [],
  controllers: [DisturlController],
  providers: [DisturInterceptor],
})
export class DisturlModule { }
