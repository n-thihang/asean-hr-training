import { UserAccountModel } from '@domain/model/user-account.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateUserAccountRequestDto } from '@presentations/dtos/user-account/update-user-account.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateUserAccountProfileUsecase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_COMMITTED,
  })
  async execute(userAccount: UserAccountModel, data: UpdateUserAccountRequestDto): Promise<SuccessResponseDto> {
    const newUserAccountModel = new UserAccountModel(data);
    const result = await this.unitOfWork
      .getUserAccountRepository()
      .updateProfile(userAccount.uuid, newUserAccountModel);
    return { result };
  }
}
