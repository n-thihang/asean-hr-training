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
import { SocialMediaModel } from '@domain/model/social-media.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { SuccessResponseDto } from '@presentations/dtos';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { CreateSocialMediaResponseDto, UpdateSocialMediaDto } from '@presentations/dtos/social-media';
import { UserAccountModel } from '@domain/model';
import { AdminGuard } from '@infrastructure/common/guards';
import { CreateSocialByAdminMediaDto } from '@presentations/dtos/social-media/create-social-media-by-admin.dto';

@ApiTags('Social Media')
@Controller({
  version: '1',
})
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateSocialMediaByAdminUseCases)
    private readonly createSocialMediaUseCases: UseCaseProxy<UseCase<SocialMediaModel>>,
    @Inject(UsecasesProxyProvide.UpdateSocialMediaByAdminUseCases)
    private readonly updateSocialMediaUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteSocialMediaByAdminUseCases)
    private readonly deleteSocialMediaUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(CreateSocialMediaResponseDto)
  @ApiOperation({ description: 'Create social media for admin' })
  @HttpCode(201)
  @Post()
  public async create(
    @Body(ValidationPipe) createSocialDto: CreateSocialByAdminMediaDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SocialMediaModel> {
    return await this.createSocialMediaUseCases.getInstance().execute(createSocialDto, user);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Delete social media for admin' })
  @HttpCode(200)
  @Delete(':id')
  public async delete(@Param('id') id: string): Promise<SuccessResponseDto> {
    return await this.deleteSocialMediaUseCases.getInstance().execute(id);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Update social media for admin' })
  @HttpCode(200)
  @Put(':id')
  public async update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateSocialDto: UpdateSocialMediaDto,
  ): Promise<SuccessResponseDto> {
    return await this.updateSocialMediaUseCases.getInstance().execute(id, updateSocialDto);
  }
}
