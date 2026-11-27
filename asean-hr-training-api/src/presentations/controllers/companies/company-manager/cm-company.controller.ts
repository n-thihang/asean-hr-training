import { UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyManagerGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Body, Controller, HttpCode, Inject, Param, Put, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateCompanyRequestDto } from '@presentations/dtos/company';

@ApiTags('Company')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyManagerGuard)
export class CompanyManagerCompanyController {
  constructor(
    @Inject(UsecasesProxyProvide.UpdateCompanyByCompanyManagerUseCase)
    private readonly updateCompanyUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update company for Admin' })
  @Put(':uuid')
  @HttpCode(200)
  public async update(
    @Param('uuid') uuid: string,
    @Body(ValidationPipe) updateCompanyDto: UpdateCompanyRequestDto,
    @CurrentUser() updateByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.updateCompanyUseCases.getInstance().execute(uuid, updateCompanyDto, updateByUser);
  }
}
