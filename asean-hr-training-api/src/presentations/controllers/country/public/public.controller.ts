import { CountryModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, SkipAuth } from '@infrastructure/common/decorators';
import { ApiPaginatedRequest } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CountryEntity } from '@infrastructure/entities';
import { CountryMapper } from '@infrastructure/mapper/country.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { CountryResponseDto } from '@presentations/dtos/country';

@ApiTags('Countries')
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetCountriesListUseCase)
    public readonly getCountrytriesListUseCases: UseCaseProxy<UseCase<PaginationResponseDto<CountryModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailCountryUseCase)
    public readonly getDetailCountryUseCases: UseCaseProxy<UseCase<CountryModel>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<CountryResponseDto>)
  @ApiPaginatedRequest(CountryEntity)
  @ApiOperation({ description: 'Get Country List' })
  @Get('')
  @HttpCode(200)
  @SkipAuth()
  public async getCountriesList(
    @PaginationParams(CountryEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<CountryResponseDto>> {
    const { content, ...rest } = await this.getCountrytriesListUseCases.getInstance().execute(params);
    return {
      content: content.map(CountryMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(CountryResponseDto)
  @ApiOperation({ description: 'Get Country Detail' })
  @Get('/:countryId')
  @HttpCode(200)
  @SkipAuth()
  public async getDetailCountry(@Param('countryId') countryId: string): Promise<CountryResponseDto> {
    const countryModel = await this.getDetailCountryUseCases.getInstance().execute(countryId);
    return CountryMapper.toDto(countryModel);
  }
}
