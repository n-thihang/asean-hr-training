import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [AdminController],
})
export class AdminModule {}
