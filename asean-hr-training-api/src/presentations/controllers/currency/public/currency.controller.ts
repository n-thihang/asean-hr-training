import { CurrencyModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  SkipAuth,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CurrencyEntity } from '@infrastructure/entities';
import { CurrencyMapper } from '@infrastructure/mapper/currency.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { CurrencyResponseDto } from '@presentations/dtos/currency/currency-response.dto';

@ApiTags('Currencies')
@Controller()
export class PublicCurrencyController {
  constructor(
    @Inject(UsecasesProxyProvide.GetCurrenciesListUseCases)
    public readonly getCurrenciesListUseCases: UseCaseProxy<UseCase<PaginationResponseDto<CurrencyModel>>>,

    @Inject(UsecasesProxyProvide.GetDetailCurrencyUseCases)
    public readonly getDetailCurrencyUseCases: UseCaseProxy<UseCase<CurrencyModel>>,
  ) {}

  @ApiPaginatedResponse(CurrencyResponseDto)
  @ApiPaginatedRequest(CurrencyEntity)
  @ApiOperation({ description: 'Get Currencies List' })
  @Get('')
  @HttpCode(200)
  @SkipAuth()
  public async getCurrenciesList(
    @PaginationParams(CurrencyEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<CurrencyResponseDto>> {
    const { content, ...rest } = await this.getCurrenciesListUseCases.getInstance().execute(params);
    return {
      content: content.map(CurrencyMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(CurrencyResponseDto)
  @ApiOperation({ description: 'Get Currency Detail' })
  @Get('/:uuid')
  @SkipAuth()
  @HttpCode(200)
  public async getDetailCurrency(@Param('uuid') uuid: string): Promise<CurrencyResponseDto> {
    const currencyModel = await this.getDetailCurrencyUseCases.getInstance().execute(uuid);
    return CurrencyMapper.toDto(currencyModel);
  }
}
