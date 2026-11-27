import { JobModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  SkipAuth,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { JobEntity } from '@infrastructure/entities';
import { JobMapper } from '@infrastructure/mapper/job.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Inject, Get, HttpCode, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PaginationResponseDto, PaginationRequest } from '@presentations/dtos';
import { JobResponseDto } from '@presentations/dtos/job';

@ApiTags('Jobs')
@SkipAuth()
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetListJobsUsecase)
    public readonly getListJobsUsecase: UseCaseProxy<UseCase<PaginationResponseDto<JobModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailJobUsecase)
    public readonly getDetailJobUsecase: UseCaseProxy<UseCase<JobModel>>,
  ) {}

  @ApiPaginatedResponse(JobResponseDto)
  @ApiPaginatedRequest(JobEntity)
  @ApiOperation({ description: 'Get Jobs List' })
  @Get('')
  @HttpCode(200)
  public async getJobsList(
    @PaginationParams(JobEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<JobResponseDto>> {
    const { content, ...rest } = await this.getListJobsUsecase.getInstance().execute(params);
    return {
      content: content.map(JobMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(JobResponseDto)
  @ApiOperation({ description: 'Get Job Detail' })
  @Get('/:jobId')
  @HttpCode(200)
  public async getDetailJob(@Param('jobId') jobId: string): Promise<JobResponseDto> {
    const jobModel = await this.getDetailJobUsecase.getInstance().execute(jobId);
    return JobMapper.toDto(jobModel);
  }
}
