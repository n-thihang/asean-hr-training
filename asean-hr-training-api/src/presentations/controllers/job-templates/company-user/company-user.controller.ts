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
import { CompanyUserGuard } from '@infrastructure/common/guards';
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
import { JobTemplateResponseDto, CreateJobTemplateDto, UpdateJobTemplateDto } from '@presentations/dtos/job-template';

@ApiTags('Job Templates')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyUserGuard)
export class CompanyUserController {
  constructor(
    @Inject(UsecasesProxyProvide.GetJobTemplatesByCompanyUserUseCase)
    public readonly getJobTemplatesByCompanyUserUseCase: UseCaseProxy<UseCase<PaginationResponseDto<JobTemplateModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailJobTemplateByCompanyUserUseCase)
    public readonly getDetailJobTemplateByCompanyUserUseCase: UseCaseProxy<UseCase<JobTemplateModel>>,
    @Inject(UsecasesProxyProvide.CreateJobTemplateByCompanyUserUseCase)
    public readonly createJobTemplateByCompanyUserUseCase: UseCaseProxy<UseCase<JobTemplateModel>>,
    @Inject(UsecasesProxyProvide.UpdateJobTemplateByCompanyUserUseCase)
    public readonly updateJobTemplateByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteJobTemplateByCompanyUserUseCase)
    public readonly deleteJobTemplateByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiPaginatedResponse(JobTemplateResponseDto)
  @ApiPaginatedRequest(JobTemplateEntity)
  @ApiOperation({ description: 'Get Job Templates List for Company User' })
  @Get('')
  @HttpCode(200)
  public async getJobTemplatesByCompanyUser(
    @PaginationParams(JobTemplateEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<JobTemplateResponseDto>> {
    const { content, ...rest } = await this.getJobTemplatesByCompanyUserUseCase.getInstance().execute(params, user);
    return {
      content: content.map(JobTemplateMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(JobTemplateResponseDto)
  @ApiOperation({ description: 'Get Job Template Detail for Company User' })
  @Get('/:jobTemplateId')
  @HttpCode(200)
  public async getDetailJobTemplateByCompanyUser(
    @Param('jobTemplateId') jobTemplateId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobTemplateResponseDto> {
    const jobTemplateModel = await this.getDetailJobTemplateByCompanyUserUseCase
      .getInstance()
      .execute(jobTemplateId, user);
    return JobTemplateMapper.toDto(jobTemplateModel);
  }

  @ApiGlobalResponse(JobTemplateResponseDto)
  @ApiOperation({ description: 'Job Template Create for Company User' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: CreateJobTemplateDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobTemplateResponseDto> {
    const jobTemplateModel = await this.createJobTemplateByCompanyUserUseCase.getInstance().execute(createDto, user);
    return JobTemplateMapper.toDto(jobTemplateModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Template Update for Company User' })
  @Put('/:jobTemplateId')
  @HttpCode(200)
  public async update(
    @Param('jobTemplateId') jobTemplateId: string,
    @Body(ValidationPipe) updateDto: UpdateJobTemplateDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateJobTemplateByCompanyUserUseCase
      .getInstance()
      .execute(jobTemplateId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Job Template Delete for Company ManaŒger' })
  @Delete('/:jobTemplateId')
  @HttpCode(200)
  public async delete(
    @Param('jobTemplateId') jobTemplateId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteJobTemplateByCompanyUserUseCase.getInstance().execute(jobTemplateId, user);
    return response;
  }
}
