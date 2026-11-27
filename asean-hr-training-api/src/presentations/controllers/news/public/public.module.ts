import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [PublicController],
})
export class PublicModule {}
