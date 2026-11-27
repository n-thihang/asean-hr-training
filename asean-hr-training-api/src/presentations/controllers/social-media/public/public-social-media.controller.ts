import { SocialMediaModel } from '@domain/model/social-media.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  SkipAuth,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { SocialMediaEntity } from '@infrastructure/entities';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { CreateSocialMediaResponseDto } from '@presentations/dtos/social-media';

@ApiTags('Social Media')
@Controller({
  version: '1',
})
@SkipAuth()
export class PublicSocialMediaController {
  constructor(
    @Inject(UsecasesProxyProvide.GetListSocialMediaUseCases)
    private readonly getListSocialMediaUseCases: UseCaseProxy<UseCase<PaginationResponseDto<SocialMediaModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailSocialMediaUseCases)
    private readonly getDetailSocialMediaUseCases: UseCaseProxy<UseCase<SocialMediaModel>>,
  ) {}

  @ApiPaginatedResponse(SocialMediaModel)
  @ApiOperation({ description: 'Get list social media' })
  @HttpCode(200)
  @Get()
  @ApiPaginatedRequest(SocialMediaEntity)
  public async findAll(
    @PaginationParams(SocialMediaEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<SocialMediaModel>> {
    const { content, ...data } = await this.getListSocialMediaUseCases.getInstance().execute(params);
    return {
      content,
      ...data,
    };
  }

  @ApiGlobalResponse(CreateSocialMediaResponseDto)
  @ApiOperation({ description: 'Get detail social media' })
  @HttpCode(200)
  @Get(':uuid')
  public async findOne(@Param('uuid') uuid: string): Promise<SocialMediaModel> {
    console.log(uuid);
    return await this.getDetailSocialMediaUseCases.getInstance().execute(uuid);
  }
}
