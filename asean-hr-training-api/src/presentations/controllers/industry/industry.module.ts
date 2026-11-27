import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [
    AdminModule,
    PublicModule,
    RouterModule.register([
      {
        path: 'industries',
        module: PublicModule,
        children: [
          {
            path: 'admin',
            module: AdminModule,
          },
        ],
      },
    ]),
  ],
})
export class IndustryModule {}
