import { UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  CurrentUser,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyManagerGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UserAccountEntity } from '@infrastructure/entities';
import { UserAccountMapper } from '@infrastructure/mapper/user-account.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
  Put,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import { RegisterUserRequesDto } from '@presentations/dtos/authentication';
import { UserAccountResponseDto } from '@presentations/dtos/user-account';
import { UpdateUserAccountRequestDto } from '@presentations/dtos/user-account/update-user-account.dto';

@ApiTags('User Account')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyManagerGuard)
export class CompanyManagerController {
  constructor(
    @Inject(UsecasesProxyProvide.GetUserAccountListByCompanyManagerUseCase)
    public readonly getUserAccountListByCompanyManagerUseCase: UseCaseProxy<
      UseCase<PaginationResponseDto<UserAccountModel>>
    >,
    @Inject(UsecasesProxyProvide.GetDetailUserAccountByCompanyManagerUseCase)
    public readonly getDetailUserAccountByCompanyManagerUseCase: UseCaseProxy<UseCase<UserAccountModel>>,
    @Inject(UsecasesProxyProvide.CreateUserAccountByCompanyManagerUseCase)
    public readonly createUserAccountByCompanyManagerUseCase: UseCaseProxy<UseCase<UserAccountModel>>,
    @Inject(UsecasesProxyProvide.UpdateUserAccountByCompanyManagerUseCase)
    public readonly updateUserAccountByCompanyManagerUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteUserAccountByCompanyManagerUseCase)
    public readonly deleteUserAccountByCompanyManagerUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.RestoreUserAccountByCompanyManagerUseCase)
    public readonly restoreUserAccountByCompanyManagerUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiPaginatedResponse(UserAccountResponseDto)
  @ApiPaginatedRequest(UserAccountEntity)
  @ApiOperation({ description: 'Get User Account List for Company Manager' })
  @Get('')
  @HttpCode(200)
  public async getUserAccountListByCompanyManager(
    @PaginationParams(UserAccountEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<UserAccountResponseDto>> {
    const { content, ...rest } = await this.getUserAccountListByCompanyManagerUseCase
      .getInstance()
      .execute(params, user);
    return {
      content: content.map(UserAccountMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(UserAccountResponseDto)
  @ApiOperation({ description: 'Get Detail User Account for Company Manager' })
  @Get('/:userAccountId')
  @HttpCode(200)
  public async getDetailUserAccountByCompanyManager(
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<UserAccountResponseDto> {
    const UserAccountModel = await this.getDetailUserAccountByCompanyManagerUseCase
      .getInstance()
      .execute(userAccountId, user);
    return UserAccountMapper.toDto(UserAccountModel);
  }

  @ApiGlobalResponse(UserAccountResponseDto)
  @ApiOperation({ description: 'Create User Account for Company Manager' })
  @Post('')
  @HttpCode(201)
  public async createUserAccountByCompanyManager(
    @Body(ValidationPipe) createDto: RegisterUserRequesDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<UserAccountResponseDto> {
    const userModel = await this.createUserAccountByCompanyManagerUseCase.getInstance().execute(createDto, user);
    return UserAccountMapper.toDto(userModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update User Account for Company Manager' })
  @Put('/:userAccountId')
  @HttpCode(200)
  public async updateUserAccountByCompanyManager(
    @Body(ValidationPipe) updateDto: UpdateUserAccountRequestDto,
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.updateUserAccountByCompanyManagerUseCase.getInstance().execute(userAccountId, updateDto, user);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Soft delete User Account for Company Manager' })
  @Delete('/:userAccountId')
  @HttpCode(200)
  public async deleteUserAccountByCompanyManager(
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.deleteUserAccountByCompanyManagerUseCase.getInstance().execute(userAccountId, user);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Restore User Account for Company Manager' })
  @Put('/:userAccountId/restore')
  @HttpCode(200)
  public async restoreUserAccountByCompanyManager(
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.restoreUserAccountByCompanyManagerUseCase.getInstance().execute(userAccountId, user);
  }
}
