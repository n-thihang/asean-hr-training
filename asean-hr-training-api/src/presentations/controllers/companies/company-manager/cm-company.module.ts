import { Module } from '@nestjs/common';
import { CompanyManagerCompanyController } from './cm-company.controller';

@Module({
  controllers: [CompanyManagerCompanyController],
})
export class CompanyManagerCompanyModule {}
