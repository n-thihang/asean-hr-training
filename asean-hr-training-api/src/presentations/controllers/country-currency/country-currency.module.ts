import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminCountryCurencyModule } from './admin/country-currency.module';

@Module({
  imports: [
    AdminCountryCurencyModule,
    RouterModule.register([
      {
        path: 'admin',
        module: AdminCountryCurencyModule,
      },
    ]),
  ],
})
export class CountryCurrencyModule {}
