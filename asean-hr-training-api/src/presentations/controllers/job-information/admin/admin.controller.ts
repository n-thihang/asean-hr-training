import { JobInformationModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest, CurrentUser } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { JobInformationEntity } from '@infrastructure/entities/job-information.entity';
import { JobInformationMapper } from '@infrastructure/mapper/job-information.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
  Put,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import {
  AdminCreateJobInformationDto,
  AdminUpdateJobInformationDto,
  JobInformationResponseDto,
} from '@presentations/dtos/job-information';

@ApiTags('Job Information')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class JobInformationAdminController {
  constructor(
    @Inject(UsecasesProxyProvide.GetJobInformationsUseCase)
    public readonly getJobInformationsUseCase: UseCaseProxy<UseCase<PaginationResponseDto<JobInformationModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailJobInformationUseCase)
    public readonly getDetailJobInformationUseCase: UseCaseProxy<UseCase<JobInformationModel>>,
    @Inject(UsecasesProxyProvide.CreateJobInformationUseCase)
    public readonly createJobInformationUseCase: UseCaseProxy<UseCase<JobInformationModel>>,
    @Inject(UsecasesProxyProvide.UpdateJobInformationUseCase)
    public readonly updateJobInformationUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteJobInformationUseCase)
    public readonly deleteJobInformationUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<JobInformationModel>)
  @ApiPaginatedRequest(JobInformationEntity)
  @ApiOperation({ description: 'Get Job Information List For Admin' })
  @Get('')
  @HttpCode(200)
  public async getJobInformation(
    @PaginationParams(JobInformationEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<JobInformationResponseDto>> {
    const { content, ...rest } = await this.getJobInformationsUseCase.getInstance().execute(params);
    return {
      content: content.map(JobInformationMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(JobInformationResponseDto)
  @ApiOperation({ description: 'Get Detail Job Information For Admin' })
  @Get('/:jobInformationId')
  @HttpCode(200)
  public async getDetailJobInformation(
    @Param('jobInformationId') jobInformationId: string,
  ): Promise<JobInformationResponseDto> {
    const jobInformationModel = await this.getDetailJobInformationUseCase.getInstance().execute(jobInformationId);
    return JobInformationMapper.toDto(jobInformationModel);
  }

  @ApiGlobalResponse(JobInformationResponseDto)
  @ApiOperation({ description: 'Create Job Information By Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: AdminCreateJobInformationDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobInformationResponseDto> {
    const jobInformationModel = await this.createJobInformationUseCase.getInstance().execute(createDto, user);

    return JobInformationMapper.toDto(jobInformationModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update Job Information By Admin' })
  @Put('/:jobInformationId')
  @HttpCode(200)
  public async update(
    @Param('jobInformationId') jobInformationId: string,
    @Body(ValidationPipe) updateDto: AdminUpdateJobInformationDto,
    @CurrentUser() user: UserAccountModel,
  ) {
    const response = await this.updateJobInformationUseCase.getInstance().execute(jobInformationId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete Job Information By Admin' })
  @Delete('/:jobInformationId')
  @HttpCode(200)
  public async delete(@Param('jobInformationId') jobInformationId: string) {
    const response = await this.deleteJobInformationUseCase.getInstance().execute(jobInformationId);
    return response;
  }
}
