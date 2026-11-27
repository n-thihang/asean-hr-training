import { Module } from '@nestjs/common';
import { PublicModule } from './public/public.module';
import { RouterModule } from '@nestjs/core';
import { CompanyUserModule } from './company-user/company-user.module';
import { CompanyManagerModule } from './company-manager/company-manager.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    PublicModule,
    CompanyUserModule,
    CompanyManagerModule,
    AdminModule,
    RouterModule.register([
      {
        path: 'news',
        module: PublicModule,
        children: [
          {
            path: 'company-user',
            module: CompanyUserModule,
          },
          {
            path: 'company-manager',
            module: CompanyManagerModule,
          },
          {
            path: 'admin',
            module: AdminModule,
          },
        ],
      },
    ]),
  ],
})
export class NewsModule {}
