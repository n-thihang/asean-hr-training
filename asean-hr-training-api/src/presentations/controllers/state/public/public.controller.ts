import { StateModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, ApiPaginatedRequest, SkipAuth } from '@infrastructure/common/decorators';
import { PaginationParams } from '@infrastructure/common/decorators/pagination-params.decorator';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { StateEntity } from '@infrastructure/entities';
import { StateMapper } from '@infrastructure/mapper/state.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { StateResponseDto } from '@presentations/dtos/state';

@ApiTags('States')
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetStatesListUseCase)
    public readonly getStatesListUseCases: UseCaseProxy<UseCase<PaginationResponseDto<StateModel>>>,
    @Inject(UsecasesProxyProvide.GetDetailStateUseCase)
    public readonly getDetailStateUseCases: UseCaseProxy<UseCase<StateModel>>,
    @Inject(UsecasesProxyProvide.GetStatesListByStateIdUseCase)
    public readonly getStatesListByStateIdUseCases: UseCaseProxy<UseCase<PaginationResponseDto<StateModel>>>,
  ) {}

  @ApiGlobalResponse(PaginationResponseDto<StateResponseDto>)
  @ApiPaginatedRequest(StateEntity)
  @ApiOperation({ description: 'Get States List' })
  @Get('')
  @HttpCode(200)
  @SkipAuth()
  public async getStatesList(
    @PaginationParams(StateEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<StateResponseDto>> {
    const { content, ...rest } = await this.getStatesListUseCases.getInstance().execute(params);
    return {
      content: content.map(StateMapper.toDto),
      ...rest,
    };
  }

  @ApiGlobalResponse(StateResponseDto)
  @ApiOperation({ description: 'Get State Detail' })
  @Get('/:stateId')
  @HttpCode(200)
  @SkipAuth()
  public async getDetailState(@Param('stateId') stateId: string): Promise<StateResponseDto> {
    const stateModel = await this.getDetailStateUseCases.getInstance().execute(stateId);
    return StateMapper.toDto(stateModel);
  }

  @ApiGlobalResponse(PaginationResponseDto<StateResponseDto>)
  @ApiPaginatedRequest(StateEntity)
  @ApiOperation({ description: 'Get States List by Country Id' })
  @Get('/country/:countryId')
  @HttpCode(200)
  @SkipAuth()
  public async getStatesListByStateId(
    @Param('countryId') countryId: string,
    @PaginationParams(StateEntity) params: PaginationRequest,
  ): Promise<PaginationResponseDto<StateResponseDto>> {
    const { content, ...rest } = await this.getStatesListByStateIdUseCases.getInstance().execute(countryId, params);
    return {
      content: content.map(StateMapper.toDto),
      ...rest,
    };
  }
}
