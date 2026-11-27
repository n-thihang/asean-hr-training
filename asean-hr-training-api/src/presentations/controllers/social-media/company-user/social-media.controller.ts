import { UserAccountModel } from '@domain/model';
import { SocialMediaModel } from '@domain/model/social-media.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  CurrentUser,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { CompanyUserGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { SocialMediaEntity } from '@infrastructure/entities';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Body, Controller, Get, HttpCode, Inject, Param, Post, Put, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import {
  CreateSocialMediaDto,
  CreateSocialMediaResponseDto,
  UpdateSocialMediaDto,
} from '@presentations/dtos/social-media';

@ApiTags('Social Media')
@Controller({
  version: '1',
})
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(CompanyUserGuard)
export class CompanyUserSocialMediaController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateSocialMediaUseByCompanyUserUseCases)
    private readonly createSocialMediaUseCases: UseCaseProxy<UseCase<SocialMediaModel>>,
    @Inject(UsecasesProxyProvide.UpdateSocialMediaByCompanyUserUseCases)
    private readonly updateSocialMediaUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.GetListSocialMediaByCompanyUserUseCases)
    private readonly getListSocialMediaByCompanyUserUseCases: UseCaseProxy<
      UseCase<PaginationResponseDto<SocialMediaModel>>
    >,
  ) {}

  @ApiPaginatedResponse(SocialMediaModel)
  @ApiOperation({ description: 'Get list social media by company user' })
  @ApiPaginatedRequest(SocialMediaEntity)
  @HttpCode(200)
  @Get('')
  public async getListByCompanyUser(
    @CurrentUser() user: UserAccountModel,
    @PaginationParams(SocialMediaEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<SocialMediaModel>> {
    const { content, ...data } = await this.getListSocialMediaByCompanyUserUseCases.getInstance().execute(user, params);
    return {
      content,
      ...data,
    };
  }

  @ApiGlobalResponse(CreateSocialMediaResponseDto)
  @ApiOperation({ description: 'Create social media for company user' })
  @HttpCode(200)
  @Post()
  public async create(
    @Body(ValidationPipe) createSocialDto: CreateSocialMediaDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<CreateSocialMediaDto> {
    return await this.createSocialMediaUseCases.getInstance().execute(createSocialDto, user);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update social media by company user' })
  @HttpCode(200)
  @Put(':uuid')
  public async update(
    @Param('uuid') uuid: string,
    @Body(ValidationPipe) updateSocialDto: UpdateSocialMediaDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.updateSocialMediaUseCases.getInstance().execute(uuid, updateSocialDto, user);
  }
}
