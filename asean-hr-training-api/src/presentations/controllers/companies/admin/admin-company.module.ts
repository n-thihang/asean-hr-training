import { Module } from '@nestjs/common';
import { AdminCompanyController } from './admin-company.controller';

@Module({
  controllers: [AdminCompanyController],
})
export class AdminCompanyModule {}
