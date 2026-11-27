import { Module } from '@nestjs/common';
import { AdminCurrencyController } from './currency.controller';

@Module({
  controllers: [AdminCurrencyController],
})
export class AdminCurrencyModule {}
