import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  SkipAuth,
} from '@infrastructure/common/decorators';
import { NewsEntity } from '@infrastructure/entities';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { NewsModel } from '@domain/model';
import { NewsMapper } from '@infrastructure/mapper/news.mapper';
import { NewsResponseDto } from '@presentations/dtos/news/news-response.dto';

@ApiTags('News')
@Controller()
@SkipAuth()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetNewsListUseCase)
    public readonly getNewsListUseCase: UseCaseProxy<UseCase<PaginationResponseDto<NewsModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailNewsUseCase)
    public readonly getDetailNewsUseCase: UseCaseProxy<UseCase<NewsModel>>,
  ) {}

  @ApiPaginatedResponse(NewsResponseDto)
  @ApiPaginatedRequest(NewsEntity)
  @ApiOperation({ description: 'Get News for Public' })
  @Get('')
  @HttpCode(200)
  public async getNewsList(
    @PaginationParams(NewsEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<NewsResponseDto>> {
    const { content, ...rest } = await this.getNewsListUseCase.getInstance().execute(params);
    return {
      content: content.map(NewsMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(NewsResponseDto)
  @ApiOperation({ description: 'Get detail News for Public' })
  @Get('/:newsId')
  @HttpCode(200)
  public async getDetailNews(@Param('newsId') newsId: string): Promise<NewsResponseDto> {
    const newsModel = await this.getDetailNewsUseCase.getInstance().execute(newsId);
    return NewsMapper.toDto(newsModel);
  }
}
