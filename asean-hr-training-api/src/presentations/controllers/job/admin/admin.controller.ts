import { UserAccountModel } from '@domain/model';
import { JobModel } from '@domain/model/job.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { JobMapper } from '@infrastructure/mapper/job.mapper';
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
import { AdminCreateJobDto, AdminUpdateJobDto, JobResponseDto } from '@presentations/dtos/job';

@ApiTags('Jobs')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateJobByAdminUsecase)
    private readonly createJobByAdminUsecase: UseCaseProxy<UseCase<JobModel>>,
    @Inject(UsecasesProxyProvide.UpdateJobByAdminUsecase)
    private readonly updateJobByAdminUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteJobByAdminUsecase)
    private readonly deleteJobByAdminUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(JobResponseDto)
  @ApiOperation({ description: 'Job Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: AdminCreateJobDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobResponseDto> {
    const JobModel = await this.createJobByAdminUsecase.getInstance().execute(createDto, user);
    return JobMapper.toDto(JobModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Update for Admin' })
  @Put('/:jobId')
  @HttpCode(200)
  public async update(
    @Param('jobId') jobId: string,
    @Body(ValidationPipe) updateDto: AdminUpdateJobDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateJobByAdminUsecase.getInstance().execute(jobId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Delete for Admin' })
  @Delete('/:jobId')
  @HttpCode(200)
  public async delete(@Param('jobId') jobId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteJobByAdminUsecase.getInstance().execute(jobId);
    return response;
  }
}
