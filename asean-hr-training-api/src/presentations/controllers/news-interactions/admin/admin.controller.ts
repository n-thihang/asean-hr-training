import { UserAccountModel } from '@domain/model';
import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  CurrentUser,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { NewsInteractionEntity } from '@infrastructure/entities';
import { NewsInteractionsMapper } from '@infrastructure/mapper/news-interaction.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import {
  Controller,
  HttpCode,
  Inject,
  UseGuards,
  Get,
  Post,
  Body,
  Put,
  ValidationPipe,
  Delete,
  Param,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import { CreateNewsInteractionsDto, UpdateNewsInteractionsDto } from '@presentations/dtos/news-interactions';
import { NewsInteractionResponseDto } from '@presentations/dtos/news-interactions/news-interactions-response.dto';

@ApiTags('News-Interactions')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.GetNewsInteractionsListByAdminUseCase)
    public readonly getNewsInteractionsListByAdminUseCase: UseCaseProxy<
      UseCase<PaginationResponseDto<NewsInteractionsModel>>
    >,
    @Inject(UsecasesProxyProvide.GetDetailNewsInteractionsByAdminUseCase)
    public readonly getDetailNewsInteractionsByAdminUseCase: UseCaseProxy<UseCase<NewsInteractionsModel>>,
    @Inject(UsecasesProxyProvide.CreateNewsInteractionsByAdminUseCase)
    public readonly createNewsInteractionsByAdminUseCase: UseCaseProxy<UseCase<NewsInteractionsModel>>,
    @Inject(UsecasesProxyProvide.UpdateNewsInteractionsByAdminUseCase)
    public readonly updateNewsInteractionsByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteNewsInteractionsByAdminUseCase)
    public readonly deleteNewsInteractionsByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiPaginatedResponse(NewsInteractionResponseDto)
  @ApiPaginatedRequest(NewsInteractionEntity)
  @ApiOperation({ description: 'GET News Interactions by Admin' })
  @Get('')
  @HttpCode(200)
  public async getNewsInteractionsList(
    @PaginationParams(NewsInteractionEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<NewsInteractionResponseDto>> {
    const { content, ...rest } = await this.getNewsInteractionsListByAdminUseCase.getInstance().execute(params);
    return {
      content: content.map(NewsInteractionsMapper.toCreate),
      ...rest,
    };
  }

  // @ApiGlobalResponse(NewsInteractionResponseDto)
  // @ApiOperation({description: "GET detail News Interactions by Admin"})
  // @Get("/:newsInteractionsId")
  // @HttpCode(200)
  // public async getDetailNewsInteractions (@Param("newsInteractionsId") newsInteractionsId: string): Promise<NewsInteractionResponseDto> {
  //     const newsInteractionsModel = await this.getDetailNewsInteractionsByAdminUseCase.getInstance().execute(newsInteractionsId)
  //     return NewsInteractionsMapper.toDto(newsInteractionsModel)
  // }

  @ApiGlobalResponse(NewsInteractionResponseDto)
  @ApiOperation({ description: 'POST News Interactions by Admin' })
  @Post('')
  @HttpCode(201)
  public async createNewsInteractions(
    @Body(ValidationPipe) createDto: CreateNewsInteractionsDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<NewsInteractionResponseDto> {
    const newsInteractionsModel = await this.createNewsInteractionsByAdminUseCase
      .getInstance()
      .execute(createDto, user);
    return NewsInteractionsMapper.toDto(newsInteractionsModel);
  }

  @ApiGlobalResponse(NewsInteractionResponseDto)
  @ApiOperation({ description: 'PUT News Interactions by Admin' })
  @Put('/:newsInteractionsId')
  @HttpCode(200)
  public async updateNewsInteractions(
    @Param('newsInteractionsId') newsInteractionsId: string,
    @Body(ValidationPipe) updateDto: UpdateNewsInteractionsDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateNewsInteractionsByAdminUseCase
      .getInstance()
      .execute(newsInteractionsId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(NewsInteractionResponseDto)
  @ApiOperation({ description: 'DELETE News Interactions by Admin' })
  @Delete('/:newsInteractionId')
  @HttpCode(200)
  public async deleteNewsInteractions(
    @Param('newsInteractionId') newsInteractionId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteNewsInteractionsByAdminUseCase.getInstance().execute(newsInteractionId, user);
    return response;
  }
}
