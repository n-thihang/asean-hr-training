import { CityModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest, SkipAuth } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CityEntity } from '@infrastructure/entities';
import { CityMapper } from '@infrastructure/mapper/city.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { CityResponseDto } from '@presentations/dtos/city';

@ApiTags('Cities')
@SkipAuth()
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetListCitiesUseCase)
    public readonly getListCitiesUseCase: UseCaseProxy<UseCase<PaginationResponseDto<CityModel>>>,
    @Inject(UsecasesProxyProvide.GetListCitiesByStateUseCase)
    public readonly getListCitiesByStateUseCase: UseCaseProxy<UseCase<PaginationResponseDto<CityModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailCityUseCase)
    public readonly getDetailCityUseCases: UseCaseProxy<UseCase<CityModel>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<CityResponseDto>)
  @ApiPaginatedRequest(CityEntity)
  @ApiOperation({ description: 'Get Cities List' })
  @Get('')
  @HttpCode(200)
  public async getCitiesList(
    @PaginationParams(CityEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<CityResponseDto>> {
    const { content, ...rest } = await this.getListCitiesUseCase.getInstance().execute(params);
    return {
      content: content.map(CityMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(PaginationResponseDto<CityResponseDto>)
  @ApiPaginatedRequest(CityEntity)
  @ApiOperation({ description: 'Get Cities List' })
  @Get('get-by-state/:stateId')
  @HttpCode(200)
  public async getCitiesListByState(
    @Param('stateId') stateId: string,
    @PaginationParams(CityEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<CityResponseDto>> {
    const { content, ...rest } = await this.getListCitiesByStateUseCase.getInstance().execute(stateId, params);
    return {
      content: content.map(CityMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(CityResponseDto)
  @ApiOperation({ description: 'Get City Detail' })
  @Get('/:cityId')
  @HttpCode(200)
  public async getDetailCity(@Param('cityId') cityId: string): Promise<CityResponseDto> {
    const cityModel = await this.getDetailCityUseCases.getInstance().execute(cityId);
    return CityMapper.toDto(cityModel);
  }
}
