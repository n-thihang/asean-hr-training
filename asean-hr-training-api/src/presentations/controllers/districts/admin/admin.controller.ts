import { DistrictModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { DistrictMapper } from '@infrastructure/mapper/district.mapper';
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
import { DistrictResponseDto, CreateDistrictDto, UpdateDistrictDto } from '@presentations/dtos/district';

@ApiTags('Districts')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateDistrictUseCase)
    private readonly createDistrictUseCases: UseCaseProxy<UseCase<DistrictModel>>,
    @Inject(UsecasesProxyProvide.UpdateDistrictUseCase)
    private readonly updateDistrictUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteDistrictUseCase)
    private readonly deleteDistrictUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(DistrictResponseDto)
  @ApiOperation({ description: 'District Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(@Body(ValidationPipe) createDto: CreateDistrictDto): Promise<DistrictResponseDto> {
    const districtModel = await this.createDistrictUseCases.getInstance().execute(createDto);
    return DistrictMapper.toDto(districtModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'District Update for Admin' })
  @Put('/:districtId')
  @HttpCode(200)
  public async update(
    @Param('districtId') districtId: string,
    @Body(ValidationPipe) updateDto: UpdateDistrictDto,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateDistrictUseCases.getInstance().execute(districtId, updateDto);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'District Delete for Admin' })
  @Delete('/:districtId')
  @HttpCode(200)
  public async delete(@Param('districtId') districtId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteDistrictUseCases.getInstance().execute(districtId);
    return response;
  }
}
