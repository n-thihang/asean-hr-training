import { Module } from '@nestjs/common';
import { PublicCompanyController } from './public-company.controller';

@Module({
  controllers: [PublicCompanyController],
})
export class PublicCompanyModule {}
