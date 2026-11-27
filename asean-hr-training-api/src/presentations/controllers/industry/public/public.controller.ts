import { IndustryModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedResponse, SkipAuth } from '@infrastructure/common/decorators';
import { ApiPaginatedRequest } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { IndustryEntity } from '@infrastructure/entities';
import { IndustryMapper } from '@infrastructure/mapper/industry.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { IndustryResponseDto } from '@presentations/dtos/industry';

@ApiTags('Industries')
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetIndustriesListUseCase)
    public readonly getIndustriesListUseCases: UseCaseProxy<UseCase<PaginationResponseDto<IndustryModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailIndustryUseCase)
    public readonly getDetailIndustryUseCases: UseCaseProxy<UseCase<IndustryModel>>,
  ) {}

  @ApiPaginatedResponse(IndustryResponseDto)
  @ApiPaginatedRequest(IndustryEntity)
  @ApiOperation({ description: 'Get Industries List' })
  @Get('')
  @HttpCode(200)
  @SkipAuth()
  public async getIndustriesList(
    @PaginationParams(IndustryEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<IndustryResponseDto>> {
    const { content, ...rest } = await this.getIndustriesListUseCases.getInstance().execute(params);
    return {
      content: content.map(IndustryMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(IndustryResponseDto)
  @ApiOperation({ description: 'Get Industry Detail' })
  @Get('/:industryId')
  @HttpCode(200)
  @SkipAuth()
  public async getDetailIndustry(@Param('industryId') industryId: string): Promise<IndustryResponseDto> {
    const industryModel = await this.getDetailIndustryUseCases.getInstance().execute(industryId);
    return IndustryMapper.toDto(industryModel);
  }
}
