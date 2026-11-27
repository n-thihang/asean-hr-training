import { AppliedJobModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest, ApiPaginatedResponse } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyUserGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { AppliedJobEntity } from '@infrastructure/entities';
import { AppliedJobMapper } from '@infrastructure/mapper/applied-job.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Body, Controller, Get, HttpCode, Inject, Param, Put, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import { AppliedJobResponseDto, UpdateAppliedJobStatusDto } from '@presentations/dtos/applied-job';

@ApiTags('Applied Jobs')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyUserGuard)
export class CompanyUserController {
  constructor(
    @Inject(UsecasesProxyProvide.GetDetailAppliedJobByCompanyUserUseCase)
    public readonly getDetailAppliedJobByCompanyUserUseCase: UseCaseProxy<UseCase<AppliedJobModel>>,
    @Inject(UsecasesProxyProvide.GetListAppliedJobsByJobUseCase)
    public readonly getListAppliedJobsByJobUseCase: UseCaseProxy<UseCase<PaginationResponseDto<AppliedJobModel>>>,
    @Inject(UsecasesProxyProvide.GetListAppliedJobsUseCase)
    public readonly getListAppliedJobsUseCase: UseCaseProxy<UseCase<PaginationResponseDto<AppliedJobModel>>>,
    @Inject(UsecasesProxyProvide.UpdateAppliedJobStatusUseCase)
    public readonly updateAppliedJobStatusUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(AppliedJobResponseDto)
  @ApiOperation({ description: 'Get Detail Applied Job for Company User' })
  @Get('/:appliedJobId')
  @HttpCode(200)
  public async getDetailAppliedJobByCompanyUser(
    @Param('appliedJobId') appliedJobId: string,
  ): Promise<AppliedJobResponseDto> {
    const appliedJob = await this.getDetailAppliedJobByCompanyUserUseCase.getInstance().execute(appliedJobId);
    return AppliedJobMapper.toDto(appliedJob);
  }

  @ApiPaginatedResponse(AppliedJobResponseDto)
  @ApiPaginatedRequest(AppliedJobEntity)
  @ApiOperation({ description: 'Get Applied Jobs List By Job Id for Company User' })
  @Get('/get-by-job/:jobId')
  @HttpCode(200)
  public async getListAppliedJobsByJob(
    @Param('jobId') jobId: string,
    @PaginationParams(AppliedJobEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<AppliedJobResponseDto>> {
    const { content, ...rest } = await this.getListAppliedJobsByJobUseCase.getInstance().execute(params, jobId);
    return {
      content: content.map(AppliedJobMapper.toDto),
      ...rest,
    };
  }

  @ApiPaginatedResponse(AppliedJobResponseDto)
  @ApiPaginatedRequest(AppliedJobEntity)
  @ApiOperation({ description: 'Get Applied Jobs List for Company User' })
  @Get('')
  @HttpCode(200)
  public async getListAppliedJobs(
    @PaginationParams(AppliedJobEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<AppliedJobResponseDto>> {
    const { content, ...rest } = await this.getListAppliedJobsUseCase.getInstance().execute(params);
    return {
      content: content.map(AppliedJobMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Applied Job Update for Company User' })
  @Put('/:appliedJobId')
  @HttpCode(200)
  public async updateAppliedJobStatus(
    @Param('appliedJobId') appliedJobId: string,
    @Body(ValidationPipe) updateDto: UpdateAppliedJobStatusDto,
  ): Promise<SuccessResponseDto> {
    const result = await this.updateAppliedJobStatusUseCase.getInstance().execute(appliedJobId, updateDto);
    return result;
  }
}
