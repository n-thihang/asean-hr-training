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

@ApiTags('Branches')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyManagerGuard)
export class CompanyManagerController {
  constructor(
    @Inject(UsecasesProxyProvide.DeleteBranchByCompanyManagerUseCase)
    public readonly deleteBranchByCompanyManagerUseCase: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Branch Delete for Company Manager' })
  @Delete('/:branchId')
  @HttpCode(200)
  public async delete(
    @Param('branchId') branchId: string,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.deleteBranchByCompanyManagerUseCase.getInstance().execute(branchId, user);
    return response;
  }
}
