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
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { ApiCvBodyAdmin, ApiGlobalResponse, ApiPaginatedRequest, SkipAuth } from '@infrastructure/common/decorators';
import {
  CurriculumVitaeResponseDto,
  CurriculumVitaeResponseDtoByAdmin,
  CreateCurriculumVitaeRequestDtoByAdmin,
  UpdateCurriculumVitaeRequestDtoByAdmin,
} from '@presentations/dtos/curriculum-vitae';
import { CurriculumVitaeMapper } from '@infrastructure/mapper/curriculum-vitae.mapper';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import { CurriculumVitaeModel } from '@domain/model';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { CurriculumVitaeEntity } from '@infrastructure/entities';
import { AdminGuard } from '@infrastructure/common/guards';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileValidationPipe } from '@infrastructure/common/pipes';
import { CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE } from '@infrastructure/common/constants';

@ApiTags('Curriculum Vitaes')
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
@SkipAuth()
@Controller()
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateCurriculumVitaeByAdminUseCase)
    private readonly createCurriculumVitaeByAdminUsecase: UseCaseProxy<UseCase<CurriculumVitaeModel>>,

    @Inject(UsecasesProxyProvide.GetListCurriculumVitaeByAdminUseCase)
    private readonly getListCurriculumVitaeByAdminUseCase: UseCaseProxy<
      UseCase<PaginationResponseDto<CurriculumVitaeModel>>
    >,

    @Inject(UsecasesProxyProvide.GetDetailCurriculumVitaeByAdminUseCase)
    private readonly getDetailCurriculumVitaeByAdminUseCase: UseCaseProxy<UseCase<CurriculumVitaeModel>>,

    @Inject(UsecasesProxyProvide.UpdateCurriculumVitaeByAdminUseCase)
    private readonly updateCurriculumVitaeByAdminUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,

    @Inject(UsecasesProxyProvide.DeleteCurriculumVitaeByAdminUseCase)
    private readonly deleteCurriculumVitaeByAdminUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<CurriculumVitaeResponseDto>)
  @ApiPaginatedRequest(CurriculumVitaeEntity)
  @ApiOperation({ description: 'Get Curriculum Vitae List of User by Admin' })
  @Get('')
  @HttpCode(200)
  public async getList(
    @PaginationParams(CurriculumVitaeEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<CurriculumVitaeResponseDto>> {
    const { content, ...rest } = await this.getListCurriculumVitaeByAdminUseCase.getInstance().execute(params);
    return {
      content,
      ...rest,
    };
  }

  @ApiGlobalResponse(CurriculumVitaeResponseDtoByAdmin)
  @Post('')
  @HttpCode(201)
  @ApiOperation({ description: 'Create Curriculum Vitae of User by Admin' })
  @ApiCvBodyAdmin()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  public async create(
    @Body() createCVDto: CreateCurriculumVitaeRequestDtoByAdmin,
    @UploadedFile(new FileValidationPipe('file', CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE))
    file: Express.Multer.File,
  ): Promise<CurriculumVitaeResponseDto> {
    const { originalname, buffer, size, mimetype } = file;
    const { name, userId } = createCVDto;

    const result = await this.createCurriculumVitaeByAdminUsecase
      .getInstance()
      .execute(name, buffer, originalname, size, mimetype, userId);
    return CurriculumVitaeMapper.toDtoAdmin(result);
  }

  @ApiGlobalResponse(CurriculumVitaeResponseDtoByAdmin)
  @ApiOperation({ description: 'Get Detail Curriculum Vitae of User by Admin' })
  @Get('/:cvId')
  @HttpCode(200)
  public async getDetail(@Param('cvId') cvId: number): Promise<any> {
    const result = await this.getDetailCurriculumVitaeByAdminUseCase.getInstance().execute(cvId);
    return result;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update Curriculum Vitae of User by Admin' })
  @Put('/:cvId')
  @HttpCode(200)
  @ApiCvBodyAdmin()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  public async update(
    @Param('cvId') cvId: number,
    @Body() updateCVDto: UpdateCurriculumVitaeRequestDtoByAdmin,
    @UploadedFile(new FileValidationPipe('file', CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE))
    file: Express.Multer.File,
  ): Promise<SuccessResponseDto> {
    const { name, userId } = updateCVDto;
    console.log('Update tran thanh luna', name, userId);
    const result = await this.updateCurriculumVitaeByAdminUsecase.getInstance().execute(userId, cvId, name, file);
    return result;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete Curriculum Vitae of User by Admin' })
  @Delete('/:cvId')
  @HttpCode(200)
  public async softDelete(@Param('cvId') cvId: number): Promise<SuccessResponseDto> {
    const result = await this.deleteCurriculumVitaeByAdminUsecase.getInstance().execute(cvId);
    return result;
  }
}
