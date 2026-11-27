import { Global, Module } from '@nestjs/common';
import { EmailConsumer } from './email';
import { RabbitMQConfigModule } from '@infrastructure/config/rabbit-mq/rabbit-mq.module';

@Module({
  imports: [RabbitMQConfigModule],
  providers: [EmailConsumer],
  exports: [EmailConsumer],
})
@Global()
export class ConsumerModule {}
