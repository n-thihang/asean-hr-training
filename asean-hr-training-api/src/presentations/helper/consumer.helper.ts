import { QueueRequest } from '@domain/queues';
import { MessageErrorHandler, Nack } from '@golevelup/nestjs-rabbitmq';
import { ISendMailOptions } from '@nestjs-modules/mailer';
import { Channel, ConsumeMessage } from 'amqplib';

const maxRetries: number = 3;

/* eslint-disable @typescript-eslint/no-unused-vars */
export const ReplyErrorCallback: MessageErrorHandler = (channel: Channel, msg: ConsumeMessage, error: Nack) => {
  const retries: number = msg.fields.deliveryTag;
  const redelivered: boolean = msg.fields.redelivered;

  if (retries < maxRetries || !redelivered) {
    // Retry Message
    channel.nack(msg, false, true);
  } else {
    const content: QueueRequest<ISendMailOptions> = JSON.parse(msg.content.toString());
    const encodedMessage: QueueRequest = {
      routingKey: msg.fields.routingKey,
      exchange: msg.fields.exchange,
      transactionId: content.transactionId,
      content: content.content,
    };

    // PUSH MESSAGE TO DeadLetter
    // channel.publish('', '', Buffer.from(JSON.stringify(encodedMessage), 'utf8'));
    channel.reject(msg, false);
  }
};
