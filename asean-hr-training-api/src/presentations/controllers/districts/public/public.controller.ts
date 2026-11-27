import { DistrictModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest, SkipAuth } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { DistrictEntity } from '@infrastructure/entities';
import { DistrictMapper } from '@infrastructure/mapper/district.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { DistrictResponseDto } from '@presentations/dtos/district';

@ApiTags('Districts')
@SkipAuth()
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetListDistrictsUseCase)
    public readonly getListDistrictsUseCase: UseCaseProxy<UseCase<PaginationResponseDto<DistrictModel>>>,
    @Inject(UsecasesProxyProvide.GetListDistrictsByCityUseCase)
    public readonly getListDistrictsByCityUseCase: UseCaseProxy<UseCase<PaginationResponseDto<DistrictModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailDistrictUseCase)
    public readonly getDetailDistrictUseCases: UseCaseProxy<UseCase<DistrictModel>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<DistrictResponseDto>)
  @ApiPaginatedRequest(DistrictEntity)
  @ApiOperation({ description: 'Get Districts List' })
  @Get('')
  @HttpCode(200)
  public async getDistrictsList(
    @PaginationParams(DistrictEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<DistrictResponseDto>> {
    const { content, ...rest } = await this.getListDistrictsUseCase.getInstance().execute(params);
    return {
      content: content.map(DistrictMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(PaginationResponseDto<DistrictResponseDto>)
  @ApiPaginatedRequest(DistrictEntity)
  @ApiOperation({ description: 'Get Districts List' })
  @Get('get-by-city/:cityId')
  @HttpCode(200)
  public async getDistrictsListByState(
    @Param('cityId') cityId: string,
    @PaginationParams(DistrictEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<DistrictResponseDto>> {
    const { content, ...rest } = await this.getListDistrictsByCityUseCase.getInstance().execute(cityId, params);
    return {
      content: content.map(DistrictMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(DistrictResponseDto)
  @ApiOperation({ description: 'Get District Detail' })
  @Get('/:districtId')
  @HttpCode(200)
  public async getDetailDistrict(@Param('districtId') districtId: string): Promise<DistrictResponseDto> {
    const districtModel = await this.getDetailDistrictUseCases.getInstance().execute(districtId);
    return DistrictMapper.toDto(districtModel);
  }
}
