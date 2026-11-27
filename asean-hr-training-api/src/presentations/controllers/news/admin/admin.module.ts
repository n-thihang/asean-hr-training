import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [AdminController],
})
export class AdminModule {}
