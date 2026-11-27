import { UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyManagerGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Delete, HttpCode, Inject, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SuccessResponseDto } from '@presentations/dtos';

@ApiTags('Social Media')
@Controller({
  version: '1',
})
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyManagerGuard)
export class CompanyManagerSocialMediaController {
  constructor(
    @Inject(UsecasesProxyProvide.DeleteSocialMediaByCompanyManagerUseCases)
    private readonly deleteSocialMediaUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete social media for company manager' })
  @HttpCode(200)
  @Delete(':uuid')
  @ApiBearerAuth(TOKEN_NAME)
  public async delete(@Param('uuid') uuid: string, @CurrentUser() user: UserAccountModel): Promise<SuccessResponseDto> {
    return await this.deleteSocialMediaUseCases.getInstance().execute(uuid, user);
  }
}
