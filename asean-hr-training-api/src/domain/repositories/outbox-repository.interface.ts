import { CreateOutboxDto, UpdateOutboxDto } from '@presentations/dtos/outbox';
import { OutboxModel } from '@domain/model';

export interface IOutboxRepository {
  getEntityManager(): any;

  findAllQueuingOutboxes(): Promise<OutboxModel[]>;

  findOneByTransactionId(transactionId: string): Promise<OutboxModel | null>;

  markAsSent(transactionId: string): Promise<boolean>;

  markAsError(transactionId: string): Promise<boolean>;

  markAsHandled(transactionId: string): Promise<boolean>;

  createOutbox(dto: CreateOutboxDto): Promise<boolean>;

  updateOutbox(id: number, dto: UpdateOutboxDto): Promise<boolean>;

  deleteOutbox(id: number): Promise<boolean>;
}
