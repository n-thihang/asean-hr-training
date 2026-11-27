import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { RegisterUserRequestDto } from '@presentations/dtos/authentication';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { DEFAULT_EXCHANGE_NAME, MAIL_ROUTING_KEY } from '@infrastructure/common/constants/queue.constant';
import { BadRequestException } from '@nestjs/common';

export class RegisterUseCases implements UseCase<UserAccountModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  @Transactional({
    isolationLevel: IsolationLevel.SERIALIZABLE,
    replication: true,
  })
  public async execute(dto: RegisterUserRequestDto): Promise<UserAccountModel> {
    await this.unitOfWork
      .getUserLoginDataRepository()
      .IsUserLoginDataExisted({ email: dto.userLogin.email })
      .then((user) => {
        if (user) throw new BadRequestException('The email address is already in use');
      });

    const userAccountModel = await this.unitOfWork.getUserAccountRepository().register(dto, undefined);

    dto.userLogin.userAccountId = userAccountModel.id;
    userAccountModel.userLoginData = await this.unitOfWork
      .getUserLoginDataRepository()
      .createUserLoginData(dto.userLogin);

    await this.unitOfWork.getOutboxRepository().createOutbox({
      content: {
        to: dto.userLogin.email,
        subject: 'Welcome to Our App! Please confirm your Email',
        template: './confirmation',
        context: {
          name: `${dto.userAccount.firstName} ${dto.userAccount.lastName}`,
          url: ``,
        },
      },
      exchange: DEFAULT_EXCHANGE_NAME,
      routingKey: MAIL_ROUTING_KEY,
    });

    return userAccountModel;
  }
}
