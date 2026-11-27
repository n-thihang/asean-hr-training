import { HowToModel } from '@domain/model/how-to.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import {
  ApiGlobalResponse,
  ApiPaginatedRequest,
  ApiPaginatedResponse,
  SkipAuth,
} from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { HowToEntity } from '@infrastructure/entities/how-to.entity';
import { HowToMapper } from '@infrastructure/mapper/how-to.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { HowToResponseDto } from '@presentations/dtos/how-to/how-to-response.dto';

@ApiTags('How to')
@SkipAuth()
@Controller({})
export class PublicHowToController {
  constructor(
    @Inject(UsecasesProxyProvide.DetailHowToUseCase)
    private readonly detailHowToUseCases: UseCaseProxy<UseCase<HowToModel>>,

    @Inject(UsecasesProxyProvide.ListAllHowToUseCase)
    private readonly listAllHowToUseCase: UseCaseProxy<UseCase<PaginationResponseDto<HowToModel>>>,
  ) {}

  @ApiPaginatedResponse(HowToResponseDto)
  @ApiPaginatedRequest(HowToEntity)
  @ApiOperation({ description: 'List all of How to' })
  @Get()
  @HttpCode(200)
  public async getList(
    @PaginationParams(HowToEntity) pagination: PaginationRequest,
  ): Promise<PaginationResponseDto<HowToResponseDto>> {
    const { content, ...rest } = await this.listAllHowToUseCase.getInstance().execute(pagination);
    return { content: content.map(HowToMapper.toDto), ...rest };
  }

  @ApiGlobalResponse(HowToResponseDto)
  @ApiOperation({ description: 'Detail How to' })
  @Get('/:howToId')
  @HttpCode(200)
  public async getDetailHowTo(@Param('howToId') id: string): Promise<HowToResponseDto> {
    const howtoModel = await this.detailHowToUseCases.getInstance().execute(id);
    return HowToMapper.toDto(howtoModel);
  }
}
