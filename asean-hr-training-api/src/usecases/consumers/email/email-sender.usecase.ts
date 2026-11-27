import { IMailerService } from '@domain/mailer/mailer.interface';
import { QueueRequest } from '@domain/queues';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { ISendMailOptions } from '@nestjs-modules/mailer';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class EmailSenderUseCases implements UseCase<void> {
  constructor(
    private readonly mailerService: IMailerService,
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
  ) {}

  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_UNCOMMITTED,
  })
  async execute(request: QueueRequest<ISendMailOptions>): Promise<void> {
    const { transactionId, content } = request;

    // Get transaction outbox
    const outbox = await this.unitOfWork.getOutboxRepository().findOneByTransactionId(transactionId);

    // The MQ is sent to queue
    await this.unitOfWork.getOutboxRepository().markAsSent(transactionId);

    // If the outbox is being handled, end this consumer, else mark it as handled
    if (outbox.isHandled) return;

    // Send emails
    await this.mailerService.sendMail(JSON.parse(content as string));
    await this.unitOfWork.getOutboxRepository().markAsHandled(transactionId);

    return;
  }
}
