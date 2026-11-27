import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminCompanyModule } from './admin/admin-company.module';
import { CompanyManagerCompanyModule } from './company-manager/cm-company.module';
import { PublicCompanyModule } from './public/public-company.module';

@Module({
  imports: [
    AdminCompanyModule,
    CompanyManagerCompanyModule,
    PublicCompanyModule,
    RouterModule.register([
      {
        path: 'companies',
        module: PublicCompanyModule,
        children: [
          {
            path: 'admin',
            module: AdminCompanyModule,
          },
          {
            path: 'company-manager',
            module: CompanyManagerCompanyModule,
          },
        ],
      },
    ]),
  ],
})
export class CompanyModule {}
