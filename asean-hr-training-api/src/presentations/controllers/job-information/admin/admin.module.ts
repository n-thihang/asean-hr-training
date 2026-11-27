import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { Module } from '@nestjs/common';
import { JobInformationAdminController } from './admin.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [JobInformationAdminController],
})
export class AdminModule {}
