import { SuccessResponseDto } from '@presentations/dtos';
import { UserAccountModel } from 'src/domain/model/user-account.model';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UserAccountResponseDto } from '@presentations/dtos/user-account/user-account-response.dto';
import { Body, Controller, Get, Inject, Post, Put, ValidationPipe, Request } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UseCase } from '@domain/usecase/usecase.interface';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UserAccountMapper } from '@infrastructure/mapper/user-account.mapper';
import { UpdateUserAccountRequestDto } from '@presentations/dtos/user-account/update-user-account.dto';
import { ChangePasswordRequestDto } from '@presentations/dtos/user-account/change-password-request.dto';

@ApiTags('User Account')
@ApiBearerAuth(TOKEN_NAME)
@Controller({})
export class UsersController {
  constructor(
    @Inject(UsecasesProxyProvide.GetUserAccountProfileUseCase)
    private readonly getUserAccountProfileUseCase: UseCaseProxy<UseCase<UserAccountModel>>,
    @Inject(UsecasesProxyProvide.UpdateUserAccountProfileUseCase)
    private readonly updateUserAccountProfileUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.ChangeUserPasswordUsecase)
    private readonly changeUserPasswordUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiOperation({ description: 'Get Profile User' })
  @ApiGlobalResponse(UserAccountResponseDto)
  @Get('/profile')
  async me(@CurrentUser() userAccountModel: UserAccountModel): Promise<UserAccountResponseDto> {
    const tobeReturnedUserAccountModel = await this.getUserAccountProfileUseCase
      .getInstance()
      .execute(userAccountModel);

    return UserAccountMapper.toDto(tobeReturnedUserAccountModel);
  }

  @ApiOperation({ description: 'Update user-info' })
  @ApiGlobalResponse(UserAccountResponseDto)
  @Put('/profile')
  async updateUser(
    @Body(ValidationPipe) accountDto: UpdateUserAccountRequestDto,
    @CurrentUser() userAccountModel: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.updateUserAccountProfileUseCase.getInstance().execute(userAccountModel, accountDto);
  }

  @ApiOperation({ description: 'Change user password' })
  @ApiGlobalResponse(SuccessResponseDto)
  @Post('/change-password')
  async changePassword(
    @Body(ValidationPipe) changePasswordRequestDto: ChangePasswordRequestDto,
    @CurrentUser() user: UserAccountModel,
    @Request() request: any,
  ): Promise<SuccessResponseDto> {
    const cookie = await this.changeUserPasswordUsecase.getInstance().execute(changePasswordRequestDto, user);
    cookie && request.res.setHeader('Set-Cookie', [cookie]);
    return {
      result: !!cookie,
    };
  }
}
