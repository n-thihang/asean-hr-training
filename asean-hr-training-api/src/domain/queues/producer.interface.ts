import { QueueRequestWithOptions } from './queue.interface';

export interface Producer {
  produceMessage(request: QueueRequestWithOptions);
}
