import { Module } from '@nestjs/common';
import { OutboxSubscriber } from '.';
import { ScheduleModule } from '@nestjs/schedule';
import { RepositoriesModule } from '@infrastructure/repositories/repositories.module';

@Module({
  imports: [RepositoriesModule, ScheduleModule.forRoot()],
  providers: [OutboxSubscriber],
  exports: [OutboxSubscriber],
})
export class SubscriberModule {}
