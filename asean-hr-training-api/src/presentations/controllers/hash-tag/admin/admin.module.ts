import { Module } from '@nestjs/common';
import { AdminHashTagController } from './admin.controller';
import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [AdminHashTagController],
})
export class AdminHashTagModule {}
