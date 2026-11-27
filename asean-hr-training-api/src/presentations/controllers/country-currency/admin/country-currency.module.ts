import { Module } from '@nestjs/common';
import { AdminCountryCurrencyController } from './country-currency.controller';

@Module({
  controllers: [AdminCountryCurrencyController],
})
export class AdminCountryCurencyModule {}
