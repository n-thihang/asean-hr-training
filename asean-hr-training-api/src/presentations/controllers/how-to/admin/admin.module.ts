import { Module } from '@nestjs/common';
import { AdminHowToController } from './admin.controller';

@Module({
  controllers: [AdminHowToController],
})
export class AdminModule {}
