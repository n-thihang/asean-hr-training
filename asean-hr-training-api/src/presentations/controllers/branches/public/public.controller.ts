import { BranchModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedResponse, SkipAuth } from '@infrastructure/common/decorators';
import { ApiPaginatedRequest } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { BranchEntity } from '@infrastructure/entities';
import { BranchMapper } from '@infrastructure/mapper/branch.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { BranchResponseDto } from '@presentations/dtos/branch';

@ApiTags('Branches')
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetBranchesListUseCase)
    public readonly getBranchesListUseCases: UseCaseProxy<UseCase<PaginationResponseDto<BranchModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailBranchUseCase)
    public readonly getDetailBranchUseCases: UseCaseProxy<UseCase<BranchModel>>,
  ) {}

  @ApiPaginatedResponse(BranchResponseDto)
  @ApiPaginatedRequest(BranchEntity)
  @ApiOperation({ description: 'Get Branches List' })
  @Get('')
  @HttpCode(200)
  @SkipAuth()
  public async getBranchesList(
    @PaginationParams(BranchEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<BranchResponseDto>> {
    const { content, ...rest } = await this.getBranchesListUseCases.getInstance().execute(params);
    return {
      content: content.map(BranchMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(BranchResponseDto)
  @ApiOperation({ description: 'Get Branch Detail' })
  @Get('/:branchId')
  @HttpCode(200)
  @SkipAuth()
  public async getDetailBranch(@Param('branchId') branchId: string): Promise<BranchResponseDto> {
    const branchModel = await this.getDetailBranchUseCases.getInstance().execute(branchId);
    return BranchMapper.toDto(branchModel);
  }
}
