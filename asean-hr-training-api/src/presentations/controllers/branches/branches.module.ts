import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';
import { CompanyManagerModule } from './company-manager/company-manager.module';
import { CompanyUserModule } from './company-user/company-user.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [
    AdminModule,
    CompanyManagerModule,
    CompanyUserModule,
    PublicModule,
    RouterModule.register([
      {
        path: 'branches',
        module: PublicModule,
        children: [
          {
            path: 'admin',
            module: AdminModule,
          },
          {
            path: 'company-manager',
            module: CompanyManagerModule,
          },
          {
            path: 'company-user',
            module: CompanyUserModule,
          },
        ],
      },
    ]),
  ],
})
export class BranchesModule {}
