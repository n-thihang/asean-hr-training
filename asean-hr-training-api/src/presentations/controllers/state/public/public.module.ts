import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';
import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [PublicController],
})
export class PublicModule {}
