import { JobModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  CurrentUser,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyUserGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { JobEntity } from '@infrastructure/entities';
import { JobMapper } from '@infrastructure/mapper/job.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Controller,
  UseGuards,
  Inject,
  Get,
  HttpCode,
  Post,
  Body,
  ValidationPipe,
  Put,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PaginationResponseDto, SuccessResponseDto, PaginationRequest } from '@presentations/dtos';
import { JobResponseDto, CreateJobDto, UpdateJobDto } from '@presentations/dtos/job';

@ApiTags('Jobs')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyUserGuard)
export class CompanyUserController {
  constructor(
    @Inject(UsecasesProxyProvide.GetListJobsByCompanyUserUsecase)
    public readonly getListJobsByCompanyUserUsecase: UseCaseProxy<UseCase<PaginationResponseDto<JobModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailJobByCompanyUserUsecase)
    public readonly getDetailJobByCompanyUserUsecase: UseCaseProxy<UseCase<JobModel>>,
    @Inject(UsecasesProxyProvide.CreateJobByCompanyUserUsecase)
    public readonly createJobByCompanyUserUsecase: UseCaseProxy<UseCase<JobModel>>,
    @Inject(UsecasesProxyProvide.UpdateJobByCompanyUserUsecase)
    public readonly updateJobByCompanyUserUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteJobByCompanyUserUsecase)
    public readonly deleteJobByCompanyUserUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiPaginatedResponse(JobResponseDto)
  @ApiPaginatedRequest(JobEntity)
  @ApiOperation({ description: 'Get Jobs List for Company User' })
  @Get('')
  @HttpCode(200)
  public async getJobsByUserCompany(
    @PaginationParams(JobEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<JobResponseDto>> {
    const { content, ...rest } = await this.getListJobsByCompanyUserUsecase.getInstance().execute(params, user);
    return {
      content: content.map(JobMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(JobResponseDto)
  @ApiOperation({ description: 'Get Job Detail for Company User' })
  @Get('/:jobId')
  @HttpCode(200)
  public async getDetailJob(
    @Param('jobId') jobId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobResponseDto> {
    const jobModel = await this.getDetailJobByCompanyUserUsecase.getInstance().execute(jobId, user);
    return JobMapper.toDto(jobModel);
  }

  @ApiGlobalResponse(JobResponseDto)
  @ApiOperation({ description: 'Job Create for Company User' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: CreateJobDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobResponseDto> {
    const jobModel = await this.createJobByCompanyUserUsecase.getInstance().execute(createDto, user);
    return JobMapper.toDto(jobModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Update for Company User' })
  @Put('/:jobId')
  @HttpCode(200)
  public async update(
    @Param('jobId') jobId: string,
    @Body(ValidationPipe) updateDto: UpdateJobDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateJobByCompanyUserUsecase.getInstance().execute(jobId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Delete for Company User' })
  @Delete('/:jobId')
  @HttpCode(200)
  public async delete(
    @Param('jobId') jobId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteJobByCompanyUserUsecase.getInstance().execute(jobId, user);
    return response;
  }
}
