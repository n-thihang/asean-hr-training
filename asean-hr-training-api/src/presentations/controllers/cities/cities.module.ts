import { Module } from '@nestjs/common';
import { AdminModule } from '@presentations/controllers/cities/admin/admin.module';
import { PublicModule } from '@presentations/controllers/cities/public/public.module';
import { RouterModule } from '@nestjs/core';

@Module({
  imports: [
    AdminModule,
    PublicModule,
    RouterModule.register([
      {
        path: 'cities',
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
export class CitiesModule {}
