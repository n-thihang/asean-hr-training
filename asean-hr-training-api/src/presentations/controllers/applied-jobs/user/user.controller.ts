import { AppliedJobModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE } from '@infrastructure/common/constants';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  CurrentUser,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UserGuard } from '@infrastructure/common/guards';
import { FileValidationPipe } from '@infrastructure/common/pipes';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { AppliedJobEntity } from '@infrastructure/entities';
import { AppliedJobMapper } from '@infrastructure/mapper/applied-job.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { AppliedJobResponseDto, CreateAppliedJobDto } from '@presentations/dtos/applied-job';

@ApiTags('Applied Jobs')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(UserGuard)
export class UserController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateAppliedJobUseCase)
    public readonly createAppliedJobUseCase: UseCaseProxy<UseCase<AppliedJobModel>>,
    @Inject(UsecasesProxyProvide.GetDetailAppliedJobByUserUseCase)
    public readonly getDetailAppliedJobByUserUseCase: UseCaseProxy<UseCase<AppliedJobModel>>,
    @Inject(UsecasesProxyProvide.GetListAppliedJobsByApplicantUseCase)
    public readonly getListAppliedJobsByApplicantUseCase: UseCaseProxy<UseCase<PaginationResponseDto<AppliedJobModel>>>,
  ) {}

  @ApiGlobalResponse(AppliedJobResponseDto)
  @ApiOperation({ description: 'Applied Job Create for Admin' })
  @Post('')
  @HttpCode(201)
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('curriculumVitaeFile'))
  public async createAppliedJob(
    @CurrentUser() user: UserAccountModel,
    @Body(ValidationPipe) createDto: CreateAppliedJobDto,
    @UploadedFile(
      new FileValidationPipe('curriculumVitaeFile', CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE),
    )
    curriculumVitaeFile?: Express.Multer.File,
  ): Promise<AppliedJobResponseDto> {
    createDto.curriculumVitaeFile = curriculumVitaeFile;
    const appliedJobModel = await this.createAppliedJobUseCase.getInstance().execute(createDto, user);
    return AppliedJobMapper.toDto(appliedJobModel);
  }

  @ApiGlobalResponse(AppliedJobResponseDto)
  @ApiOperation({ description: 'Get Detail Applied Job for Company User' })
  @Get('/:appliedJobId')
  @HttpCode(200)
  public async getDetailAppliedJobByUser(
    @Param('appliedJobId') appliedJobId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<AppliedJobResponseDto> {
    const appliedJob = await this.getDetailAppliedJobByUserUseCase.getInstance().execute(appliedJobId, user);
    return AppliedJobMapper.toDto(appliedJob);
  }

  @ApiPaginatedResponse(AppliedJobResponseDto)
  @ApiPaginatedRequest(AppliedJobEntity)
  @ApiOperation({ description: 'Get Applied Jobs List for Company User' })
  @Get('')
  @HttpCode(200)
  public async getListAppliedJobsByApplicant(
    @PaginationParams(AppliedJobEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<AppliedJobResponseDto>> {
    const { content, ...rest } = await this.getListAppliedJobsByApplicantUseCase.getInstance().execute(params, user);
    return {
      content: content.map(AppliedJobMapper.toDto),
      ...rest,
    };
  }
}
