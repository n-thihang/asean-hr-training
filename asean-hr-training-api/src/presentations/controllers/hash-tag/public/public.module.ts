import { Module } from '@nestjs/common';
import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { PublicController } from './public.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [PublicController],
})
export class PublicHashTagModule {}
