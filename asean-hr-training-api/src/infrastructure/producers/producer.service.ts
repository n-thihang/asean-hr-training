import { Producer } from '@domain/queues';
import { QueueRequestWithOptions } from '@domain/queues/queue.interface';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProducerService implements Producer {
  constructor(private readonly connection: AmqpConnection) {}

  public async produceMessage(request: QueueRequestWithOptions) {
    const { routingKey, exchange, transactionId, content, options } = request;

    this.connection.publish(exchange, routingKey, { transactionId, content }, { ...options });
  }
}
