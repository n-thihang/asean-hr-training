import { JobInformationModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest, CurrentUser } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyUserGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { JobInformationEntity } from '@infrastructure/entities/job-information.entity';
import { JobInformationMapper } from '@infrastructure/mapper/job-information.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
  Put,
  Delete,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import {
  CreateJobInformationDto,
  JobInformationResponseDto,
  UpdateJobInformationDto,
} from '@presentations/dtos/job-information';

@ApiTags('Job Information')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyUserGuard)
export class JobInformationCompanyUserController {
  constructor(
    @Inject(UsecasesProxyProvide.GetJobInformationsByCompanyUserUseCase)
    public readonly getJobInformationsByCompanyUserUseCase: UseCaseProxy<
      UseCase<PaginationResponseDto<JobInformationModel>>
    >,
    @Inject(UsecasesProxyProvide.GetDetailJobInformationByCompanyUserUseCase)
    public readonly getDetailJobInformationByCompanyUserUseCase: UseCaseProxy<UseCase<JobInformationModel>>,
    @Inject(UsecasesProxyProvide.CreateJobInformationByCompanyUserUseCase)
    public readonly createJobInformationByCompanyUserUseCase: UseCaseProxy<UseCase<JobInformationModel>>,
    @Inject(UsecasesProxyProvide.UpdateJobInformationByCompanyUserUseCase)
    public readonly updateJobInformationByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteJobInformationByCompanyUserUseCase)
    public readonly deleteJobInformationByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<JobInformationResponseDto>)
  @ApiPaginatedRequest(JobInformationEntity)
  @ApiOperation({ description: 'Get Job Information List For Company User' })
  @Get('')
  @HttpCode(200)
  public async getJobInformationsByCompanyUser(
    @PaginationParams(JobInformationEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<JobInformationResponseDto>> {
    const { content, ...rest } = await this.getJobInformationsByCompanyUserUseCase.getInstance().execute(params, user);

    return {
      content: content.map(JobInformationMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(JobInformationResponseDto)
  @ApiOperation({ description: 'Get Job Information Detail For Company User' })
  @Get('/:jobInformationId')
  @HttpCode(200)
  public async getDetailJobInformationByCompanyUser(
    @Param('jobInformationId') jobInformationId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobInformationResponseDto> {
    const jobInformationModel = await this.getDetailJobInformationByCompanyUserUseCase
      .getInstance()
      .execute(jobInformationId, user);

    return JobInformationMapper.toDto(jobInformationModel);
  }

  @ApiGlobalResponse(JobInformationResponseDto)
  @ApiOperation({ description: 'Create Job Information By Company User' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: CreateJobInformationDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<JobInformationResponseDto> {
    const jobInformationModel = await this.createJobInformationByCompanyUserUseCase
      .getInstance()
      .execute(createDto, user);
    return JobInformationMapper.toDto(jobInformationModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update Job Information By Company User' })
  @Put('/:jobInformationId')
  @HttpCode(200)
  public async update(
    @Param('jobInformationId') jobInformationId: string,
    @Body(ValidationPipe) updatedDto: UpdateJobInformationDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateJobInformationByCompanyUserUseCase
      .getInstance()
      .execute(jobInformationId, updatedDto, user);

    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete Job Information By Company Manager' })
  @Delete('/:jobInformationId')
  @HttpCode(200)
  public async delete(
    @Param('jobInformationId') jobInformationId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const reponse = await this.deleteJobInformationByCompanyUserUseCase.getInstance().execute(jobInformationId, user);

    return reponse;
  }
}
