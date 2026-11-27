import { NewsModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyUserGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { NewsMapper } from '@infrastructure/mapper/news.mapper';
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
import { CreateNewsDto, UpdateNewsDto } from '@presentations/dtos/news';
import { NewsResponseDto } from '@presentations/dtos/news/news-response.dto';

@ApiTags('News')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyUserGuard)
export class CompanyUserController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateNewsByCompanyUserUseCase)
    public readonly createNewsByCompanyUserUseCase: UseCaseProxy<UseCase<NewsModel>>,
    @Inject(UsecasesProxyProvide.UpdateNewsByCompanyUserUseCase)
    public readonly updateNewsByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteNewsByCompanyUserUseCase)
    public readonly deleteNewsByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.RestoreNewsByCompanyUserUseCase)
    public readonly restoreNewsByCompanyUserUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(NewsResponseDto)
  @ApiOperation({ description: 'Create News for Company User' })
  @Post('')
  @HttpCode(201)
  public async createNews(
    @Body(ValidationPipe) createDto: CreateNewsDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<NewsResponseDto> {
    const newsModel = await this.createNewsByCompanyUserUseCase.getInstance().execute(createDto, user);
    return NewsMapper.toDto(newsModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update News for Company User' })
  @Put('/:newsId')
  @HttpCode(200)
  public async updateNews(
    @Param('newsId') newsId: string,
    @Body(ValidationPipe) updateDto: UpdateNewsDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateNewsByCompanyUserUseCase.getInstance().execute(newsId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete News for Company User' })
  @Delete('/:newsId')
  @HttpCode(200)
  public async deleteNews(
    @Param('newsId') newsId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteNewsByCompanyUserUseCase.getInstance().execute(newsId, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Restore News for Company User' })
  @Put(':newsId/restore')
  @HttpCode(200)
  public async restoreNews(
    @Param('newsId') newsId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.restoreNewsByCompanyUserUseCase.getInstance().execute(newsId, user);
    return response;
  }
}
