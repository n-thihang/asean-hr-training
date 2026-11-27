import { Module } from '@nestjs/common';
import { PublicCurrencyController } from './currency.controller';

@Module({
  controllers: [PublicCurrencyController],
})
export class PublicCurrencyModule {}
