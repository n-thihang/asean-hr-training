import { JobTemplateModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  CurrentUser,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { JobTemplateEntity } from '@infrastructure/entities';
import { JobTemplateMapper } from '@infrastructure/mapper/job-template.mapper';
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
  AdminCreateJobTemplateDto,
  AdminUpdateJobTemplateDto,
  JobTemplateResponseDto,
} from '@presentations/dtos/job-template';

@ApiTags('Job Templates')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.GetJobTemplatesUseCase)
    public readonly getJobTemplatesUseCase: UseCaseProxy<UseCase<PaginationResponseDto<JobTemplateModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailJobTemplateUseCase)
    public readonly getDetailJobTemplateUseCase: UseCaseProxy<UseCase<JobTemplateModel>>,
    @Inject(UsecasesProxyProvide.CreateJobTemplateUseCase)
    public readonly createJobTemplateUseCase: UseCaseProxy<UseCase<JobTemplateModel>>,
    @Inject(UsecasesProxyProvide.UpdateJobTemplateUseCase)
    public readonly updateJobTemplateUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteJobTemplateUseCase)
    public readonly deleteJobTemplateUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiPaginatedResponse(JobTemplateResponseDto)
  @ApiPaginatedRequest(JobTemplateEntity)
  @ApiOperation({ description: 'Get Job Templates List for Admin' })
  @Get('')
  @HttpCode(200)
  public async getJobTemplates(
    @PaginationParams(JobTemplateEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<JobTemplateResponseDto>> {
    const { content, ...rest } = await this.getJobTemplatesUseCase.getInstance().execute(params);
    return {
      content: content.map(JobTemplateMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(JobTemplateResponseDto)
  @ApiOperation({ description: 'Get Job Template Detail for Admin' })
  @Get('/:jobTemplateId')
  @HttpCode(200)
  public async getDetailJobTemplate(@Param('jobTemplateId') jobTemplateId: string): Promise<JobTemplateResponseDto> {
    const jobTemplateModel = await this.getDetailJobTemplateUseCase.getInstance().execute(jobTemplateId);
    return JobTemplateMapper.toDto(jobTemplateModel);
  }

  @ApiGlobalResponse(JobTemplateResponseDto)
  @ApiOperation({ description: 'Job Template Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: AdminCreateJobTemplateDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobTemplateResponseDto> {
    const jobTemplateModel = await this.createJobTemplateUseCase.getInstance().execute(createDto, user);
    return JobTemplateMapper.toDto(jobTemplateModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Template Update for Admin' })
  @Put('/:jobTemplateId')
  @HttpCode(200)
  public async update(
    @Param('jobTemplateId') jobTemplateId: string,
    @Body(ValidationPipe) updateDto: AdminUpdateJobTemplateDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateJobTemplateUseCase.getInstance().execute(jobTemplateId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Template Delete for Company Manager' })
  @Delete('/:jobTemplateId')
  @HttpCode(200)
  public async delete(@Param('jobTemplateId') jobTemplateId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteJobTemplateUseCase.getInstance().execute(jobTemplateId);
    return response;
  }
}
