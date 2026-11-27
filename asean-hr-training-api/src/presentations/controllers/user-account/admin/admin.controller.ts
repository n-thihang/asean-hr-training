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
import { AdminGuard } from '@infrastructure/common/guards';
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
import { RegisterUserRequestByAdminDto } from '@presentations/dtos/authentication/create-user-by-admin.request.dto';
import { UserAccountResponseDto } from '@presentations/dtos/user-account';
import { UpdateUserAccountRequestDto } from '@presentations/dtos/user-account/update-user-account.dto';

@ApiTags('User Account')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.GetUserAccountListByAdminUseCase)
    public readonly getUserAccountListByAdminUseCase: UseCaseProxy<UseCase<PaginationResponseDto<UserAccountModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailUserAccountByAdminUseCase)
    public readonly getDetailUserAccountByAdminUseCase: UseCaseProxy<UseCase<UserAccountModel>>,
    @Inject(UsecasesProxyProvide.CreateUserAccountByAdminUseCase)
    public readonly createUserAccountByAdminUseCase: UseCaseProxy<UseCase<UserAccountModel>>,
    @Inject(UsecasesProxyProvide.UpdateUserAccountByAdminUseCase)
    public readonly updateUserAccountByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteUserAccountByAdminUseCase)
    public readonly deleteUserAccountByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.RestoreUserAccountByAdminUseCase)
    public readonly restoreUserAccountByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiPaginatedResponse(UserAccountResponseDto)
  @ApiPaginatedRequest(UserAccountEntity)
  @ApiOperation({ description: 'Get User Account List for Admin' })
  @Get('')
  @HttpCode(200)
  public async getUserAccountListByAdmin(
    @PaginationParams(UserAccountEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<UserAccountResponseDto>> {
    const { content, ...rest } = await this.getUserAccountListByAdminUseCase.getInstance().execute(params, user);
    return {
      content: content.map(UserAccountMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(UserAccountResponseDto)
  @ApiOperation({ description: 'Get Detail User Account for Admin' })
  @Get('/:userAccountId')
  @HttpCode(200)
  public async getDetailUserAccountByAdmin(
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<UserAccountResponseDto> {
    const UserAccountModel = await this.getDetailUserAccountByAdminUseCase.getInstance().execute(userAccountId, user);

    return UserAccountMapper.toDto(UserAccountModel);
  }

  @ApiGlobalResponse(UserAccountResponseDto)
  @ApiOperation({ description: 'Create User Account for Admin' })
  @Post('')
  @HttpCode(201)
  public async createUserAccountByAdmin(
    @Body(ValidationPipe) createDto: RegisterUserRequestByAdminDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<UserAccountResponseDto> {
    const userModel = await this.createUserAccountByAdminUseCase.getInstance().execute(createDto, user);
    return UserAccountMapper.toDto(userModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update User Account for Admin' })
  @Put('/:userAccountId')
  @HttpCode(200)
  public async updateUserAccountByAdmin(
    @Body(ValidationPipe) updateDto: UpdateUserAccountRequestDto,
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.updateUserAccountByAdminUseCase.getInstance().execute(userAccountId, updateDto, user);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Soft delete User Account for Admin' })
  @Delete('/:userAccountId')
  @HttpCode(200)
  public async deleteUserAccountByAdmin(
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.deleteUserAccountByAdminUseCase.getInstance().execute(userAccountId, user);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Restore User Account for Admin' })
  @Put('/:userAccountId/restore')
  @HttpCode(200)
  public async restoreUserAccountByAdmin(
    @Param('userAccountId') userAccountId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.restoreUserAccountByAdminUseCase.getInstance().execute(userAccountId, user);
  }
}
