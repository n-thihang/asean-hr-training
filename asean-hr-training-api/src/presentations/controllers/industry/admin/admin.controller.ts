import { IndustryModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { IndustryMapper } from '@infrastructure/mapper/industry.mapper';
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
import { AdminCreateIndustryDto, AdminUpdateIndustryDto, IndustryResponseDto } from '@presentations/dtos/industry';

@ApiTags('Industries')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateIndustryUseCase)
    private readonly createIndustryUseCases: UseCaseProxy<UseCase<IndustryModel>>,
    @Inject(UsecasesProxyProvide.UpdateIndustryUseCase)
    private readonly updateIndustryUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteIndustryUseCase)
    private readonly deleteIndustryUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(IndustryResponseDto)
  @ApiOperation({ description: 'Industry Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: AdminCreateIndustryDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<IndustryResponseDto> {
    const industryModel = await this.createIndustryUseCases.getInstance().execute(createDto, user);
    return IndustryMapper.toDto(industryModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Industry Update for Admin' })
  @Put('/:industryId')
  @HttpCode(200)
  public async update(
    @Param('industryId') industryId: string,
    @Body(ValidationPipe) updateDto: AdminUpdateIndustryDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateIndustryUseCases.getInstance().execute(industryId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Industry Delete for Admin' })
  @Delete('/:industryId')
  @HttpCode(200)
  public async delete(@Param('industryId') industryId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteIndustryUseCases.getInstance().execute(industryId);
    return response;
  }
}
