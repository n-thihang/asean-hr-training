import { UserAccountModel } from '@domain/model';
import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UserGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { NewsInteractionsMapper } from '@infrastructure/mapper/news-interaction.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, HttpCode, Inject, Body, Post, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateNewsInteractionsDto } from '@presentations/dtos/news-interactions';
import { NewsInteractionResponseDto } from '@presentations/dtos/news-interactions/news-interactions-response.dto';

@ApiTags('News-Interactions')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(UserGuard)
export class UserController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateRecordByUserUseCase)
    public readonly createRecordByUserUseCase: UseCaseProxy<UseCase<NewsInteractionsModel>>,
  ) {}
  @ApiGlobalResponse(NewsInteractionResponseDto)
  @ApiOperation({ description: 'Create new record by user' })
  @Post('')
  @HttpCode(201)
  public async createNewRecordByUser(
    @Body(ValidationPipe) createDto: CreateNewsInteractionsDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<NewsInteractionResponseDto> {
    const newsModel = await this.createRecordByUserUseCase.getInstance().execute(createDto, user);
    return NewsInteractionsMapper.toDto(newsModel);
  }
}
