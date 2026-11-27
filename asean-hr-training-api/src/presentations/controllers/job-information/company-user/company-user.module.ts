import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { Module } from '@nestjs/common';
import { JobInformationCompanyUserController } from './company-user.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [JobInformationCompanyUserController],
})
export class CompanyUserModule {}
