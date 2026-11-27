import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { BadRequestException, NotFoundException } from '@nestjs/common';

import { RegisterUserRequestByAdminDto } from '@presentations/dtos/authentication/create-user-by-admin.request.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateUserAccountByAdminUseCase implements UseCase<UserAccountModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  @Transactional({
    isolationLevel: IsolationLevel.SERIALIZABLE,
    replication: true,
  })
  public async execute(
    dto: RegisterUserRequestByAdminDto,
    requestingUser: UserAccountModel,
  ): Promise<UserAccountModel> {
    await this.unitOfWork
      .getUserLoginDataRepository()
      .IsUserLoginDataExisted({ email: dto.userLogin.email })
      .then((user) => {
        if (user) throw new BadRequestException('The email address is already in use');
      });

    const company = await this.unitOfWork
      .getCompanyRepository()
      .getOneCompanyByUUID(dto.userAccount.companyId)
      .then((company) => {
        if (!company) {
          throw new NotFoundException('Company not Found');
        }
        return company;
      });

    const userAccountModel = await this.unitOfWork
      .getUserAccountRepository()
      .createUserAccountWithCompanyID(dto, company.id);

    dto.userLogin.userAccountId = userAccountModel.id;

    userAccountModel.userLoginData = await this.unitOfWork
      .getUserLoginDataRepository()
      .createUserLoginDataWithPosition(dto.userLogin, requestingUser);

    userAccountModel.company = company;
    // userAccountModel.userLoginData.emailStatus = null;
    // userAccountModel.userLoginData.isTwoFactorEnabled = null;
    // userAccountModel.userLoginData.isTwoFactorVerified = null;
    // userAccountModel.userLoginData.userPosition = null;
    return userAccountModel;
  }
}
