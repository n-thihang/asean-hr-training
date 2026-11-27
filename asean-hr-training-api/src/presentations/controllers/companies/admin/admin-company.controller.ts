import { CompanyModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { CompanyMapper } from '@infrastructure/mapper/company.mapper';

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
import { CreateCompanyRequestDto, CompanyResponseDto, UpdateCompanyRequestDto } from '@presentations/dtos/company';

@ApiTags('Company')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminCompanyController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateCompanyUseCase)
    private readonly createCompanyUseCases: UseCaseProxy<UseCase<CompanyModel>>,
    @Inject(UsecasesProxyProvide.UpdateCompanyUseCase)
    private readonly updateCompanyUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteCompanyUseCase)
    private readonly deleteCompanyUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(CreateCompanyRequestDto)
  @ApiOperation({ description: 'Create company for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createCompanyDto: CreateCompanyRequestDto,
    @CurrentUser() createByUser: UserAccountModel,
  ): Promise<CompanyResponseDto> {
    const companyModel = await this.createCompanyUseCases.getInstance().execute(createCompanyDto, createByUser);
    return CompanyMapper.toDto(companyModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update company for Admin' })
  @Put(':uuid')
  @HttpCode(200)
  public async update(
    @Param('uuid') uuid: string,
    @Body(ValidationPipe) updateCompanyDto: UpdateCompanyRequestDto,
    @CurrentUser() updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.updateCompanyUseCases.getInstance().execute(uuid, updateCompanyDto, updatedByUser);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete company for Admin' })
  @Delete(':uuid')
  @HttpCode(200)
  public async delete(@Param('uuid') uuid: string): Promise<SuccessResponseDto> {
    return await this.deleteCompanyUseCases.getInstance().execute(uuid);
  }
}
