export interface QueueConfig {
  getQueueExchangeType(): string;
  getQueueExchangeName(): string;
  getQueueExchangeTimeout(): number;
  getQueueUsername(): string;
  getQueuePassword(): string;
  getQueueHost(): string;
  getQueuePort(): number;
  getQueueUri(): string;
}
