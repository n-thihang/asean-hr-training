import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module';
import { PublicModule } from './public/public.module';
import { RouterModule } from '@nestjs/core';

@Module({
  imports: [
    AdminModule,
    PublicModule,
    RouterModule.register([
      {
        path: 'how-to',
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
  controllers: [],
})
export class HowToModule {}
