import { OutboxModel } from 'src/domain/model';
import { IOutboxRepository } from 'src/domain/repositories';
import { OutboxEntity } from '@infrastructure/entities';
import { OutboxMapper } from '@infrastructure/mapper/outbox.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { CreateOutboxDto, UpdateOutboxDto } from '@presentations/dtos/outbox';
import { AsyncLocalStorage } from 'async_hooks';
import { Brackets, DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class OutboxRepository implements IOutboxRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {}

  get outboxEntityRepository(): Repository<OutboxEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(OutboxEntity);
    }
    return this.dataSource.getRepository(OutboxEntity);
  }

  async findOneByTransactionId(transactionId: string): Promise<OutboxModel | null> {
    const entity = await this.outboxEntityRepository.findOne({ where: { transactionId } });

    if (!entity) return null;

    return OutboxMapper.toModel(entity);
  }

  async findAllQueuingOutboxes(): Promise<OutboxModel[]> {
    const entities = await this.outboxEntityRepository
      .createQueryBuilder()
      .where(`is_error = :isError`, { isError: false })
      .andWhere(
        new Brackets((qb) => {
          qb.where(`is_sent = :isSentConditionFirst`, { isSentConditionFirst: false }).orWhere(
            new Brackets((qb2) => {
              qb2
                .where(`is_sent = :isSentConditionSecond`, { isSentConditionSecond: true })
                .andWhere(` is_handle = :isHandle `, { isHandle: false });
            }),
          );
        }),
      )
      .getMany();

    return entities.map(OutboxMapper.toModel);
  }

  async markAsSent(transactionId: string): Promise<boolean> {
    const result = await this.outboxEntityRepository.update(
      { transactionId, isSent: false, isError: false },
      { isSent: true },
    );

    return !!result.affected;
  }

  async markAsError(transactionId: string): Promise<boolean> {
    const result = await this.outboxEntityRepository.update({ transactionId }, { isError: true });

    return !!result.affected;
  }

  async markAsHandled(transactionId: string): Promise<boolean> {
    const result = await this.outboxEntityRepository.update(
      { transactionId, isHandled: false, isError: false },
      { isHandled: true },
    );
    return !!result.affected;
  }

  async createOutbox(dto: CreateOutboxDto): Promise<boolean> {
    const result = await this.outboxEntityRepository.save(OutboxMapper.toCreate(dto));

    return !!result;
  }

  async updateOutbox(id: number, dto: UpdateOutboxDto): Promise<boolean> {
    const result = await this.outboxEntityRepository.update({ id }, { ...dto });

    return !!result.affected;
  }

  async deleteOutbox(id: number): Promise<boolean> {
    const result = await this.outboxEntityRepository.delete({ id });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.outboxEntityRepository.manager;
  }
}
