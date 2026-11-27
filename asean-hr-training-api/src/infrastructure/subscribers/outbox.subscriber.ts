import { OutboxModel } from '@domain/model';
import { OutboxEntity } from '@infrastructure/entities';
import { ProducerService } from '@infrastructure/producers/producer.service';
import { OutboxRepository } from '@infrastructure/repositories';
import { Inject } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectConnection } from '@nestjs/typeorm';
import { Connection, EntitySubscriberInterface, EventSubscriber } from 'typeorm';

@EventSubscriber()
export class OutboxSubscriber implements EntitySubscriberInterface<OutboxEntity> {
  constructor(
    @InjectConnection() readonly connection: Connection,
    private readonly producerService: ProducerService,
    @Inject(OutboxRepository)
    private readonly outboxRepository: OutboxRepository,
  ) {
    connection.subscribers.push(this);
  }

  listenTo() {
    return OutboxEntity;
  }

  @Cron(CronExpression.EVERY_MINUTE)
  afterTransactionCommit() {
    this.processProduceAllOutboxesMessage();
  }

  private async processProduceAllOutboxesMessage() {
    const outboxes = await this.outboxRepository.findAllQueuingOutboxes();
    outboxes.forEach((outbox) => this.triggerProducer(outbox));
  }

  private triggerProducer(outbox: OutboxModel) {
    this.producerService.produceMessage({
      transactionId: outbox.transactionId,
      routingKey: outbox.routingKey,
      content: outbox.content,
      exchange: outbox.exchange,
    });
  }
}
