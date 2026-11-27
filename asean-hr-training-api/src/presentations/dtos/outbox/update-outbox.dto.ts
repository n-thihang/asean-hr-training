export class UpdateOutboxDto {
  isSent: boolean;
  isHandled: boolean;
  isError: boolean;
  exchange: string;
  routingKey: string;
  content: any;
}
