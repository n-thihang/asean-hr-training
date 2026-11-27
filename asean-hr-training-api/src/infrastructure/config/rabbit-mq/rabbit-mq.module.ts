import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { Module } from '@nestjs/common';
import { EnvironmentConfigModule } from '../environment-config/environment-config.module';
import { EnvironmentConfigService } from '../environment-config/environment-config.service';
import { QueueConfig } from '@domain/config/queue.interface';
import {
  DEFAULT_EXCHANGE_NAME,
  MAIL_FAILED_QUEUE,
  MAIL_FAILED_ROUTING_KEY,
  MAIL_QUEUE,
  MAIL_ROUTING_KEY,
} from '@infrastructure/common/constants/queue.constant';

@Module({
  imports: [
    RabbitMQModule.forRootAsync(RabbitMQModule, {
      imports: [EnvironmentConfigModule],
      useFactory: async (config: QueueConfig) => ({
        exchanges: [
          {
            name: config.getQueueExchangeName(),
            type: config.getQueueExchangeType(),
          },
        ],
        uri: config.getQueueUri(),
        connectionInitOptions: {
          timeout: config.getQueueExchangeTimeout(),
        },
        queues: [
          {
            name: MAIL_FAILED_QUEUE,
            exchange: DEFAULT_EXCHANGE_NAME,
            routingKey: MAIL_FAILED_ROUTING_KEY,
          },
          {
            name: MAIL_QUEUE,
            exchange: DEFAULT_EXCHANGE_NAME,
            routingKey: MAIL_ROUTING_KEY,
            options: {
              deadLetterExchange: DEFAULT_EXCHANGE_NAME,
              deadLetterRoutingKey: MAIL_FAILED_ROUTING_KEY,
            },
          },
        ],
      }),
      inject: [EnvironmentConfigService],
    }),
  ],
  providers: [],
  exports: [RabbitMQModule],
})
export class RabbitMQConfigModule {}
