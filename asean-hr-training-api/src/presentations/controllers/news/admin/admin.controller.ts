import { UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Delete, HttpCode, Inject, Param, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SuccessResponseDto } from '@presentations/dtos';

@ApiTags('News')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.DeleteNewsByAdminUseCase)
    public readonly deleteNewsByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.RestoreNewsByAdminUseCase)
    public readonly restoreNewsByAdminUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete News for Company User' })
  @Delete('/:newsId')
  @HttpCode(200)
  public async deleteNews(
    @Param('newsId') newsId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteNewsByAdminUseCase.getInstance().execute(newsId, user);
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
    const response = await this.restoreNewsByAdminUseCase.getInstance().execute(newsId, user);
    return response;
  }
}
