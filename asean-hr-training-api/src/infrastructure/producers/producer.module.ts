import { Global, Module } from '@nestjs/common';
import { ProducerService } from './producer.service';
import { RabbitMQConfigModule } from '@infrastructure/config/rabbit-mq/rabbit-mq.module';

@Module({
  imports: [RabbitMQConfigModule],
  providers: [ProducerService],
  exports: [ProducerService],
})
@Global()
export class ProducerModule {}
