import { NewsModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest, ApiPaginatedResponse } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyManagerGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { NewsEntity } from '@infrastructure/entities';
import { NewsMapper } from '@infrastructure/mapper/news.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { NewsResponseForCompanyManagerDto } from '@presentations/dtos/news/news-response-for-company-manager.dto';

@ApiTags('News')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyManagerGuard)
export class CompanyManagerController {
  constructor(
    @Inject(UsecasesProxyProvide.GetNewsListByCompanyManagerUseCase)
    public readonly getNewsListByCompanyManagerUseCase: UseCaseProxy<UseCase<PaginationResponseDto<NewsModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailNewsByCompanyManagerUseCase)
    public readonly getDetailNewsByCompanyManagerUseCase: UseCaseProxy<UseCase<NewsModel>>,
  ) {}

  @ApiPaginatedResponse(NewsResponseForCompanyManagerDto)
  @ApiPaginatedRequest(NewsEntity)
  @ApiOperation({ description: 'Get News for Company Manager' })
  @Get('')
  @HttpCode(200)
  public async getNewsList(
    @PaginationParams(NewsEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<NewsResponseForCompanyManagerDto>> {
    const { content, ...rest } = await this.getNewsListByCompanyManagerUseCase.getInstance().execute(params);
    return {
      content: content.map(NewsMapper.toDtoManager),
      ...rest,
    };
  }

  @ApiGlobalResponse(NewsResponseForCompanyManagerDto)
  @ApiOperation({ description: 'Get detail News for Company Manager' })
  @Get('/:newsId')
  @HttpCode(200)
  public async getDetailNews(@Param('newsId') newsId: string): Promise<NewsResponseForCompanyManagerDto> {
    const newsModel = await this.getDetailNewsByCompanyManagerUseCase.getInstance().execute(newsId);
    return NewsMapper.toDtoManager(newsModel);
  }
}
