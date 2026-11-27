import { ConsumeMessage } from 'amqplib';
import { QueueRequest } from './queue.interface';

export interface Consumer {
  handlerMessage(message: QueueRequest, amqpMsg: ConsumeMessage): Promise<void>;

  handlerFailedMessage(message: QueueRequest): Promise<void>;
}
