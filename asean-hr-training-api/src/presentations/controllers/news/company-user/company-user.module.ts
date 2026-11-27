import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { Module } from '@nestjs/common';
import { CompanyUserController } from './company-user.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [CompanyUserController],
})
export class CompanyUserModule {}
