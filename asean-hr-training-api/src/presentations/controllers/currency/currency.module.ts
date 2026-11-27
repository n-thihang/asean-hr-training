import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminCurrencyModule } from './admin/currency.module';
import { PublicCurrencyModule } from './public/currency.module';

@Module({
  imports: [
    AdminCurrencyModule,
    PublicCurrencyModule,
    RouterModule.register([
      {
        path: 'currencies',
        module: PublicCurrencyModule,
        children: [
          {
            path: 'admin',
            module: AdminCurrencyModule,
          },
        ],
      },
    ]),
  ],
})
export class CurrencyModule {}
