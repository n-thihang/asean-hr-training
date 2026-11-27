import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Controller,
  HttpCode,
  Post,
  Inject,
  Body,
  Param,
  ValidationPipe,
  UseInterceptors,
  UploadedFile,
  Delete,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';

import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { CreateHowToDto } from '@presentations/dtos/how-to/create-how-to.dto';
import { HowToMapper } from '@infrastructure/mapper/how-to.mapper';
import { UserAccountModel } from '@domain/model';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { FileInterceptor } from '@nestjs/platform-express';
import { UseCase } from '@domain/usecase/usecase.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateHowToDto } from '@presentations/dtos/how-to/update-how-to.dto';
import { AdminGuard } from '@infrastructure/common/guards';
import { HowToResponseDto } from '@presentations/dtos/how-to/how-to-response.dto';
import { FileValidationPipe } from '@infrastructure/common/pipes';
import { IMAGE_FILE_EXTENSIONS, IMAGE_MAX_FILE_SIZE } from '@infrastructure/common/constants';
import { HowToModel } from '@domain/model/how-to.model';

@ApiTags('How to')
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
@Controller()
export class AdminHowToController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateHowToUseCase)
    private readonly createHowToUseCases: UseCaseProxy<UseCase<HowToModel>>,

    @Inject(UsecasesProxyProvide.DeleteHowToUseCase)
    private readonly deleteHowToUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,

    @Inject(UsecasesProxyProvide.UpdateHowToUseCase)
    private readonly updateHowToUsecase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(HowToResponseDto)
  @ApiOperation({ description: 'Admin Create new How to' })
  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateHowToDto })
  @HttpCode(201)
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @CurrentUser() user: UserAccountModel,
    @Body(ValidationPipe) dto: CreateHowToDto,
    @UploadedFile(new FileValidationPipe('image', IMAGE_FILE_EXTENSIONS, IMAGE_MAX_FILE_SIZE))
    image: Express.Multer.File,
  ): Promise<HowToResponseDto> {
    dto.image = image;
    const howToModel = await this.createHowToUseCases.getInstance().execute(user, dto, image);
    return HowToMapper.toDto(howToModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Admin Update How to' })
  @Put('/:howToId')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateHowToDto })
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('image'))
  async update(
    @Param('howToId') id: string,
    @Body(ValidationPipe) dto: UpdateHowToDto,
    @UploadedFile(new FileValidationPipe('image', IMAGE_FILE_EXTENSIONS, IMAGE_MAX_FILE_SIZE))
    image: Express.Multer.File,
  ): Promise<SuccessResponseDto> {
    dto.image = image;
    return await this.updateHowToUsecase.getInstance().execute(id, dto, image);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Admin Delete How to' })
  @Delete('/:howToId')
  @HttpCode(200)
  async delete(@Param('howToId') id: string): Promise<SuccessResponseDto> {
    return await this.deleteHowToUsecase.getInstance().execute(id);
  }
}
