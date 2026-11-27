import { CityModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { CityMapper } from '@infrastructure/mapper/city.mapper';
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
import { CityResponseDto, CreateCityDto, UpdateCityDto } from '@presentations/dtos/city';

@ApiTags('Cities')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateCityUseCase)
    private readonly createCityUseCases: UseCaseProxy<UseCase<CityModel>>,
    @Inject(UsecasesProxyProvide.UpdateCityUseCase)
    private readonly updateCityUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteCityUseCase)
    private readonly deleteCityUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(CityResponseDto)
  @ApiOperation({ description: 'City Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(@Body(ValidationPipe) createDto: CreateCityDto): Promise<CityResponseDto> {
    const cityModel = await this.createCityUseCases.getInstance().execute(createDto);
    return CityMapper.toDto(cityModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'City Update for Admin' })
  @Put('/:cityId')
  @HttpCode(200)
  public async update(
    @Param('cityId') cityId: string,
    @Body(ValidationPipe) updateDto: UpdateCityDto,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateCityUseCases.getInstance().execute(cityId, updateDto);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'City Delete for Admin' })
  @Delete('/:cityId')
  @HttpCode(200)
  public async delete(@Param('cityId') cityId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteCityUseCases.getInstance().execute(cityId);
    return response;
  }
}
