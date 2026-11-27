import { UseCase } from '@domain/usecase/usecase.interface';
import { CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE } from '@infrastructure/common/constants';
import { ApiGlobalResponse } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { FileValidationPipe } from '@infrastructure/common/pipes';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Inject,
  Param,
  Put,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateAppliedJobDto } from '@presentations/dtos/applied-job';

@ApiTags('Applied Jobs')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.UpdateAppliedJobUseCase)
    private readonly updateAppliedJobUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteAppliedJobUseCase)
    private readonly deleteAppliedJobUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Applied Job Update for Admin' })
  @Put('/:appliedJobId')
  @HttpCode(200)
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('curriculumVitaeFile'))
  public async updateAppliedJob(
    @Param('appliedJobId') appliedJobId: string,
    @Body(ValidationPipe) updateDto: UpdateAppliedJobDto,
    @UploadedFile(
      new FileValidationPipe('curriculumVitaeFile', CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE),
    )
    curriculumVitaeFile: Express.Multer.File,
  ): Promise<SuccessResponseDto> {
    updateDto.curriculumVitaeFile = curriculumVitaeFile;
    const response = await this.updateAppliedJobUseCase.getInstance().execute(appliedJobId, updateDto);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Applied Job Delete for Admin' })
  @Delete('/:appliedJobId')
  @HttpCode(200)
  public async deleteAppliedJob(@Param('appliedJobId') appliedJobId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteAppliedJobUseCase.getInstance().execute(appliedJobId);
    return response;
  }
}
