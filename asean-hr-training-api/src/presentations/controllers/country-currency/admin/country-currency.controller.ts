import { UserAccountModel } from '@domain/model';
import { CountryCurrencyModel } from '@domain/model/country-currency.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { CountryCurrencyMapper } from '@infrastructure/mapper/country-currency.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Body, Controller, Delete, HttpCode, Inject, Param, Post, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SuccessResponseDto } from '@presentations/dtos';
import { CreateCountryCurrencyDto } from '@presentations/dtos/country-currency';
import { CountryCurrencyResponseDto } from '@presentations/dtos/country-currency/country-currency-response.dto';

@ApiTags('Country Currencies')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminCountryCurrencyController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateCountryCurrencyUseCase)
    private readonly createCountryCurrencyUseCase: UseCaseProxy<UseCase<CountryCurrencyModel>>,

    @Inject(UsecasesProxyProvide.DeleteCountryCurrencyUseCase)
    private readonly deleteCountryCurrencyUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(CountryCurrencyResponseDto)
  @ApiOperation({ description: 'Country currency create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: CreateCountryCurrencyDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<CountryCurrencyResponseDto> {
    createDto.createdBy = user.id;
    createDto.updatedBy = user.id;
    const countryCurrencyModel = await this.createCountryCurrencyUseCase.getInstance().execute(createDto, user);
    return CountryCurrencyMapper.toDto(countryCurrencyModel);
  }

  @Delete('/country/:countryId/currency/:currencyId')
  public async deleteCountryCurrency(
    @Param('countryId') countryId: number,
    @Param('currencyId') currencyId: number,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteCountryCurrencyUseCase.getInstance().execute(countryId, currencyId);
    return response;
  }
}
