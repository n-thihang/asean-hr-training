import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { Module } from '@nestjs/common';
import { CompanyManagerController } from './company-manager.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [CompanyManagerController],
})
export class CompanyManagerModule {}
