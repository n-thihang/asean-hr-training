import { CountryModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { CountryMapper } from '@infrastructure/mapper/country.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Inject,
  Param,
  Post,
  Put,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SuccessResponseDto } from '@presentations/dtos';
import { AdminCreateCountryDto, AdminUpdateCountryDto, CountryResponseDto } from '@presentations/dtos/country';

@ApiTags('Countries')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateCountryByAdminUseCase)
    private readonly createCountryByAdminUseCase: UseCaseProxy<UseCase<CountryModel>>,
    @Inject(UsecasesProxyProvide.UpdateCountryByAdminUseCase)
    private readonly updateCountryByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteCountryByAdminUseCase)
    public readonly deleteCountryByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(CountryResponseDto)
  @ApiOperation({ description: 'Country Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: AdminCreateCountryDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<CountryResponseDto> {
    const countryModel = await this.createCountryByAdminUseCase.getInstance().execute(createDto, user);
    return CountryMapper.toDto(countryModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Country Update for Admin' })
  @Put('/:countryId')
  @HttpCode(200)
  public async update(
    @Param('countryId') countryId: string,
    @Body(ValidationPipe) updateDto: AdminUpdateCountryDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateCountryByAdminUseCase.getInstance().execute(countryId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Country Delete for Admin' })
  @Delete('/:countryId')
  @HttpCode(200)
  public async delete(
    @Param('countryId') countryId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteCountryByAdminUseCase.getInstance().execute(countryId, user);
    return response;
  }
}
