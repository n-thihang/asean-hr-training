import { Module } from '@nestjs/common';
import { CompanyUserSocialMediaController } from './social-media.controller';

@Module({
  controllers: [CompanyUserSocialMediaController],
})
export class CompanyUserSocialMediaModule {}
