import { QueueRequest } from '@domain/queues';
import { Consumer } from '@domain/queues/cosumer.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  MessageHandlerErrorBehavior,
  Nack,
  RabbitSubscribe,
  defaultAssertQueueErrorHandler,
} from '@golevelup/nestjs-rabbitmq';
import {
  DEFAULT_EXCHANGE_NAME,
  MAIL_FAILED_QUEUE,
  MAIL_FAILED_ROUTING_KEY,
  MAIL_QUEUE,
  MAIL_ROUTING_KEY,
} from '@infrastructure/common/constants/queue.constant';
import { SkipAuth } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { ISendMailOptions } from '@nestjs-modules/mailer';
import { Inject, Injectable } from '@nestjs/common';
import { ReplyErrorCallback } from '@presentations/helper/consumer.helper';
import { ConsumeMessage } from 'amqplib';

@Injectable()
export class EmailConsumer implements Consumer {
  constructor(
    @Inject(UsecasesProxyProvide.EmailSender)
    private readonly emailSenderUseCases: UseCaseProxy<UseCase<void>>,
    @Inject(UsecasesProxyProvide.HandleEmailError)
    private readonly handleEmailErrorUseCases: UseCaseProxy<UseCase<void>>,
  ) {}

  @RabbitSubscribe({
    exchange: DEFAULT_EXCHANGE_NAME,
    routingKey: MAIL_ROUTING_KEY,
    queue: MAIL_QUEUE,
    errorBehavior: MessageHandlerErrorBehavior.NACK,
    errorHandler: ReplyErrorCallback,
    assertQueueErrorHandler: defaultAssertQueueErrorHandler,
    queueOptions: {
      deadLetterExchange: DEFAULT_EXCHANGE_NAME,
      deadLetterRoutingKey: MAIL_FAILED_ROUTING_KEY,
    },
  })
  @SkipAuth()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async handlerMessage(request: QueueRequest<ISendMailOptions>, amqpMsg: ConsumeMessage): Promise<void> {
    try {
      await this.emailSenderUseCases.getInstance().execute(request);
      return;
    } catch (error) {
      throw new Nack(true);
    }
  }

  @RabbitSubscribe({
    exchange: DEFAULT_EXCHANGE_NAME,
    routingKey: MAIL_FAILED_ROUTING_KEY,
    queue: MAIL_FAILED_QUEUE,
    queueOptions: {
      autoDelete: false,
    },
  })
  @SkipAuth()
  public async handlerFailedMessage(request: QueueRequest<ISendMailOptions>): Promise<any> {
    try {
      const { transactionId } = request;
      // Mark the outbox be error
      await this.handleEmailErrorUseCases.getInstance().execute(transactionId);
      return;
    } catch (error) {
      throw new Nack(true);
    }
  }
}
