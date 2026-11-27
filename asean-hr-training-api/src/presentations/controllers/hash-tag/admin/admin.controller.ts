import { HashTagModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { HashTagEntity } from '@infrastructure/entities';
import { HashTagMapper } from '@infrastructure/mapper/hash-tag.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Body, Controller, Delete, Get, HttpCode, Inject, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto, SuccessResponseDto } from '@presentations/dtos';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { HashTagResponseDto } from '@presentations/dtos/hash-tag/hash-tag-reponse.dto';
import { UpdateHashTagDto } from '@presentations/dtos/hash-tag/update-hash-tag.dto';

@ApiTags('Hash Tags')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminHashTagController {
  constructor(
    @Inject(UsecasesProxyProvide.GetListHashTagUseCases)
    private readonly getListHashTagUseCases: UseCaseProxy<UseCase<PaginationResponseDto<HashTagModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailHashTagUseCases)
    private readonly getDetailHashTagUseCases: UseCaseProxy<UseCase<HashTagModel>>,
    @Inject(UsecasesProxyProvide.CreateHashTagUseCases)
    private readonly createHashTagUseCases: UseCaseProxy<UseCase<HashTagModel>>,
    @Inject(UsecasesProxyProvide.UpdateHashTagUseCases)
    private readonly updateHashTagUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteHashTagUseCases)
    private readonly deleteHashTagUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<HashTagResponseDto>)
  @ApiPaginatedRequest(HashTagEntity)
  @ApiOperation({ description: 'Get list hash tags' })
  @Get()
  @HttpCode(200)
  public async getListHashTag(
    @PaginationParams(HashTagEntity) pagination: PaginationRequest,
  ): Promise<PaginationResponseDto<HashTagResponseDto>> {
    const { content, ...rest } = await this.getListHashTagUseCases.getInstance().execute(pagination);
    return { content: content.map(HashTagMapper.toDto), ...rest };
  }

  @ApiGlobalResponse(HashTagResponseDto)
  @ApiOperation({ description: 'Get detail hash tag' })
  @Get('/:hashTagId')
  @HttpCode(200)
  public async getDetailHashTag(@Param('hashTagId') id: string): Promise<HashTagResponseDto> {
    const hashTagModel = await this.getDetailHashTagUseCases.getInstance().execute(id);
    return HashTagMapper.toDto(hashTagModel);
  }

  @ApiGlobalResponse(HashTagResponseDto)
  @ApiOperation({ description: 'Admin create hash tag' })
  @Post()
  @HttpCode(200)
  public async createHashTag(@Body() dto: CreateHashTagDto): Promise<HashTagResponseDto> {
    const hashTagModel = await this.createHashTagUseCases.getInstance().execute(dto);
    return HashTagMapper.toDto(hashTagModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Admin update hash tag' })
  @Put('/:hashTagId')
  @HttpCode(200)
  public async updateHashTag(
    @Param('hashTagId') id: string,
    @Body() dto: UpdateHashTagDto,
  ): Promise<SuccessResponseDto> {
    return await this.updateHashTagUseCases.getInstance().execute(id, dto);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Admin delete hash tag' })
  @Delete('/:hashTagId')
  @HttpCode(200)
  public async deleteHashTag(@Param('hashTagId') id: string): Promise<SuccessResponseDto> {
    return await this.deleteHashTagUseCases.getInstance().execute(id);
  }
}
