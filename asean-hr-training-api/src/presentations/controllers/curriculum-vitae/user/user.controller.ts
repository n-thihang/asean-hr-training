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
import { ApiGlobalResponse, ApiPaginatedRequest, CurrentUser } from '@infrastructure/common/decorators';
import { CreateCurriculumVitaeRequestDto, CurriculumVitaeResponseDto } from '@presentations/dtos/curriculum-vitae';
import { CurriculumVitaeMapper } from '@infrastructure/mapper/curriculum-vitae.mapper';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import { UserAccountModel } from '@domain/model';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { CurriculumVitaeModel } from '@domain/model';
import { UpdateCurriculumVitaeRequestDto } from '@presentations/dtos/curriculum-vitae/update-curriculum-vitae-request.dto';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { CurriculumVitaeEntity } from '@infrastructure/entities';
import { ApiCvBody } from '@infrastructure/common/decorators/api-cv-body.decorator';
import { UserGuard } from '@infrastructure/common/guards/user.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileValidationPipe } from '@infrastructure/common/pipes';
import { CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE } from '@infrastructure/common/constants';

@ApiTags('Curriculum Vitaes')
@UseGuards(UserGuard)
@ApiBearerAuth(TOKEN_NAME)
@Controller()
export class UserController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateCurriculumVitaeByUserUseCase)
    private readonly createCurriculumVitaeByUserUsecase: UseCaseProxy<UseCase<CurriculumVitaeModel>>,

    @Inject(UsecasesProxyProvide.GetListCurriculumVitaeByUserUseCase)
    private readonly getListCurriculumVitaeByUserUseCase: UseCaseProxy<
      UseCase<PaginationResponseDto<CurriculumVitaeModel>>
    >,

    @Inject(UsecasesProxyProvide.GetDetailCurriculumVitaeByUserUseCase)
    private readonly getDetailCurriculumVitaeByUserUseCase: UseCaseProxy<UseCase<CurriculumVitaeModel>>,

    @Inject(UsecasesProxyProvide.UpdateCurriculumVitaeByUserUseCase)
    private readonly updateCurriculumVitaeByUserUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,

    @Inject(UsecasesProxyProvide.DeleteCurriculumVitaeByUserUseCase)
    private readonly deleteCurriculumVitaeByUserUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<CurriculumVitaeResponseDto>)
  @ApiPaginatedRequest(CurriculumVitaeEntity)
  @ApiOperation({ description: 'Get Curriculum Vitae List by User' })
  @Get('')
  @HttpCode(200)
  public async getList(
    @PaginationParams(CurriculumVitaeEntity) params: PaginationRequest,
    @CurrentUser() user: UserAccountModel,
  ): Promise<PaginationResponseDto<CurriculumVitaeResponseDto>> {
    const { content, ...rest } = await this.getListCurriculumVitaeByUserUseCase.getInstance().execute(user, params);
    return {
      content,
      ...rest,
    };
  }

  @ApiGlobalResponse(CurriculumVitaeResponseDto)
  @Post('')
  @HttpCode(201)
  @ApiOperation({ description: ' Create Curriculum Vitae By User' })
  @ApiCvBody()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  public async create(
    @CurrentUser() user: UserAccountModel,
    @Body() createCVDto: CreateCurriculumVitaeRequestDto,
    @UploadedFile(new FileValidationPipe('file', CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE))
    file: Express.Multer.File,
  ): Promise<CurriculumVitaeResponseDto> {
    const { originalname, buffer, size, mimetype } = file;
    const { name } = createCVDto;
    const result = await this.createCurriculumVitaeByUserUsecase
      .getInstance()
      .execute(name, buffer, originalname, size, mimetype, user);

    return CurriculumVitaeMapper.toDto(result);
  }

  @ApiGlobalResponse(CurriculumVitaeResponseDto)
  @ApiOperation({ description: 'Get Detail Curriculum Vitae By User' })
  @Get('/:cvId')
  @HttpCode(200)
  public async getDetail(
    @CurrentUser() user: UserAccountModel,
    @Param('cvId') cvId: number,
  ): Promise<CurriculumVitaeResponseDto> {
    const result = await this.getDetailCurriculumVitaeByUserUseCase.getInstance().execute(user, cvId);
    return CurriculumVitaeMapper.toDto(result);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @Put('/:cvId')
  @HttpCode(200)
  @ApiOperation({ description: 'Update CV by upload file By User' })
  @ApiCvBody()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  public async update(
    @CurrentUser() user: UserAccountModel,
    @Param('cvId') cvId: number,
    @Body() updateCVDto: UpdateCurriculumVitaeRequestDto,
    @UploadedFile(new FileValidationPipe('file', CURRICULUM_VITAE_FILE_EXTENSIONS, CURRICULUM_VITAE_MAX_FILE_SIZE))
    file: Express.Multer.File,
  ): Promise<SuccessResponseDto> {
    const { name } = updateCVDto;
    const result = await this.updateCurriculumVitaeByUserUsecase.getInstance().execute(user, cvId, name, file);
    console.log(result);
    return result;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete Curriculum Vitae By User' })
  @Delete('/:cvId')
  @HttpCode(200)
  public async softDelete(
    @Param('cvId') cvId: number,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const result = await this.deleteCurriculumVitaeByUserUsecase.getInstance().execute(user, cvId);
    return result;
  }
}
