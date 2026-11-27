import { OutboxEntity } from '@infrastructure/entities';
import { OutboxModel } from '@domain/model/outbox.model';
import { CreateOutboxDto, UpdateOutboxDto } from '@presentations/dtos/outbox';

export class OutboxMapper {
  public static toModel(entity: OutboxEntity): OutboxModel {
    const model = new OutboxModel();
    model.id = entity.id;
    model.transactionId = entity.transactionId;
    model.isSent = entity.isSent;
    model.isHandled = entity.isHandled;
    model.isError = entity.isError;
    model.exchange = entity.exchange;
    model.routingKey = entity.routingKey;
    model.content = entity.content;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    return model;
  }

  public static toCreate(dto: CreateOutboxDto): OutboxEntity {
    const entity = new OutboxEntity();
    entity.content = JSON.stringify(dto.content);
    entity.exchange = dto.exchange;
    entity.routingKey = dto.routingKey;

    return entity;
  }

  public static toUpdate(dto: UpdateOutboxDto): OutboxEntity {
    const entity = new OutboxEntity();
    entity.routingKey = dto.routingKey;
    entity.exchange = dto.exchange;
    entity.isSent = dto.isSent;
    entity.isHandled = dto.isHandled;
    entity.isError = dto.isError;
    entity.content = JSON.stringify(dto.content);

    return entity;
  }
}
