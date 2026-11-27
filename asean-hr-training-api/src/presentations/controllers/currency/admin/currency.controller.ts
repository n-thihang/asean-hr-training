import {
  Controller,
  Post,
  Body,
  HttpCode,
  Inject,
  Put,
  Param,
  Delete,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { CurrencyModel } from 'src/domain/model/currency.model';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { CreateCurrencyDto } from '@presentations/dtos/currency/create-currency.dto';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { SuccessResponseDto } from '@presentations/dtos';
import { UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UpdateCurrencyDto } from '@presentations/dtos/currency/update-currency.dto';
import { AdminGuard } from '@infrastructure/common/guards';
import { CurrencyResponseDto } from '@presentations/dtos/currency';
import { CurrencyMapper } from '@infrastructure/mapper/currency.mapper';

@ApiTags('Currencies')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminCurrencyController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateCurrencyUsecase)
    private readonly createCurrencyUsecase: UseCaseProxy<UseCase<CurrencyModel>>,
    @Inject(UsecasesProxyProvide.UpdateCurrencyUseCase)
    private readonly updateCurrencyUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteCurrencyUseCases)
    private readonly deleteCurrencyUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(CurrencyResponseDto)
  @ApiOperation({ description: 'Currency Create for Admin' })
  @HttpCode(201)
  @Post('')
  async create(
    @Body(ValidationPipe) dto: CreateCurrencyDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<CurrencyResponseDto> {
    dto.createdBy = user.id;
    dto.updatedBy = user.id;
    const currency = await this.createCurrencyUsecase.getInstance().execute(dto);
    return CurrencyMapper.toDto(currency);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Currency Update for Admin' })
  @HttpCode(200)
  @Put('/:uuid')
  public async update(
    @Param('uuid') uuid: string,
    @Body(ValidationPipe) dto: UpdateCurrencyDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    dto.updatedBy = user.id;
    const result = await this.updateCurrencyUseCase.getInstance().execute(uuid, dto);
    return result;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Currency Delete for Admin' })
  @HttpCode(200)
  @Delete('/:uuid')
  public async delete(@Param('uuid') uuid: string, @CurrentUser() user: UserAccountModel): Promise<SuccessResponseDto> {
    console.log('User data', user);
    const response = await this.deleteCurrencyUseCase.getInstance().execute(uuid);
    return response;
  }
}
