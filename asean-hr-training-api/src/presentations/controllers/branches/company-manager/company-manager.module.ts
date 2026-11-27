import { Module } from '@nestjs/common';
import { CompanyManagerController } from './company-manager.controller';

@Module({
  controllers: [CompanyManagerController],
})
export class CompanyManagerModule {}
