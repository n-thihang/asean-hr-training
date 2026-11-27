import { Module } from '@nestjs/common';
import { AdminModule } from '@presentations/controllers/districts/admin/admin.module';
import { PublicModule } from '@presentations/controllers/districts/public/public.module';
import { RouterModule } from '@nestjs/core';

@Module({
  imports: [
    AdminModule,
    PublicModule,
    RouterModule.register([
      {
        path: 'districts',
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
export class DistrictsModule {}
