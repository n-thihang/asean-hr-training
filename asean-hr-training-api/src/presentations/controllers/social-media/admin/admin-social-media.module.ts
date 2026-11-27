import { Module } from '@nestjs/common';
import { AdminController } from './admin-social-media.controller';

@Module({
  controllers: [AdminController],
})
export class AdminSocialMediaModule {}
