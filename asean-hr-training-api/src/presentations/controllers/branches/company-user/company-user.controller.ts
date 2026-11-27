import { BranchModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  CurrentUser,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyUserGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { BranchEntity } from '@infrastructure/entities';
import { BranchMapper } from '@infrastructure/mapper/branch.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Body, Controller, Get, HttpCode, Inject, Param, Post, Put, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import { BranchResponseDto, CreateBranchDto, UpdateBranchDto } from '@presentations/dtos/branch';

@ApiTags('Branches')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyUserGuard)
export class CompanyUserController {
  constructor(
    @Inject(UsecasesProxyProvide.GetBranchesByCompanyUserUsecase)
    public readonly getBranchesByCompanyUserUsecase: UseCaseProxy<UseCase<PaginationResponseDto<BranchModel>>>,
    @Inject(UsecasesProxyProvide.CreateBranchByCompanyUserUseCase)
    public readonly createBranchByCompanyUserUseCase: UseCaseProxy<UseCase<BranchModel>>,
    @Inject(UsecasesProxyProvide.UpdateBranchByCompanyUserUseCase)
    public readonly updateBranchByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiPaginatedResponse(BranchResponseDto)
  @ApiPaginatedRequest(BranchEntity)
  @ApiOperation({ description: 'Get Branches List for Company User' })
  @Get('')
  @HttpCode(200)
  public async getBranchesByUserCompany(
    @PaginationParams(BranchEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<BranchResponseDto>> {
    const { content, ...rest } = await this.getBranchesByCompanyUserUsecase.getInstance().execute(user, params);
    return {
      content: content.map(BranchMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(BranchResponseDto)
  @ApiOperation({ description: 'Branch Create for Company User' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: CreateBranchDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<BranchResponseDto> {
    const branchModel = await this.createBranchByCompanyUserUseCase.getInstance().execute(createDto, user);
    return BranchMapper.toDto(branchModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Branch Update for Company User' })
  @Put('/:branchId')
  @HttpCode(200)
  public async update(
    @Param('branchId') branchId: string,
    @Body(ValidationPipe) updateDto: UpdateBranchDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateBranchByCompanyUserUseCase.getInstance().execute(branchId, updateDto, user);
    return response;
  }
}
