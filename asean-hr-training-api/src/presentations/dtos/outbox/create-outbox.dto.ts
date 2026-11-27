export class CreateOutboxDto {
  routingKey: string;
  exchange: string;
  content: any;
}
