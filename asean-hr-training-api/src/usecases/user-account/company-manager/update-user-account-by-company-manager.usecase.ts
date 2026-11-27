import { UserAccountModel } from '@domain/model/user-account.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { NotFoundException, UnauthorizedException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateUserAccountRequestDto } from '@presentations/dtos/user-account/update-user-account.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateUserAccountByCompanyManagerUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_COMMITTED,
  })
  async execute(
    userAccountId: string,
    data: UpdateUserAccountRequestDto,
    requestingUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const newUserAccountModel = new UserAccountModel(data);
    await this.unitOfWork
      .getUserAccountRepository()
      .findOneByUUID(userAccountId)
      .then((user) => {
        if (user.companyId !== requestingUser.companyId) {
          throw new UnauthorizedException('Permission denied');
        }

        if (!user) {
          throw new NotFoundException('User account not found');
        }
      });

    return {
      result: await this.unitOfWork.getUserAccountRepository().updateProfile(userAccountId, newUserAccountModel),
    };
  }
}
