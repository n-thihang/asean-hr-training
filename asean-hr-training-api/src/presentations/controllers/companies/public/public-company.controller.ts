import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  SkipAuth,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyEntity } from '@infrastructure/entities';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { CompanyResponseDto } from '@presentations/dtos/company';

@ApiTags('Company')
@Controller()
@SkipAuth()
export class PublicCompanyController {
  constructor(
    @Inject(UsecasesProxyProvide.GetListCompanyUseCase)
    private readonly getAllCompanyUseCases: UseCaseProxy<UseCase<PaginationResponseDto<CompanyResponseDto>>>,
    @Inject(UsecasesProxyProvide.GetDetailCompanyUseCase)
    private readonly getDetailCompanyUseCases: UseCaseProxy<UseCase<CompanyResponseDto>>,
  ) {}

  @ApiPaginatedResponse(CompanyResponseDto)
  @ApiPaginatedRequest(CompanyEntity)
  @ApiOperation({ description: 'Get list company for Admin' })
  @Get('')
  @HttpCode(200)
  public async getAll(
    @PaginationParams(CompanyEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<CompanyResponseDto>> {
    const { content, ...data } = await this.getAllCompanyUseCases.getInstance().execute(params);
    return {
      content,
      ...data,
    };
  }

  @ApiGlobalResponse(CompanyResponseDto)
  @ApiOperation({ description: 'Get list company for Admin' })
  @Get(':uuid')
  @HttpCode(200)
  public async getDeatil(@Param('uuid') uuid: string): Promise<CompanyResponseDto> {
    return await this.getDetailCompanyUseCases.getInstance().execute(uuid);
  }
}
