import { Module } from '@nestjs/common';
import { PublicHowToController } from './public.controller';

@Module({
  controllers: [PublicHowToController],
})
export class PublicModule {}
