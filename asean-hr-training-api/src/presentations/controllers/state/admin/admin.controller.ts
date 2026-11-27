import { StateModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { StateMapper } from '@infrastructure/mapper/state.mapper';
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
import { AdminCreateStateDto, AdminUpdateStateDto, StateResponseDto } from '@presentations/dtos/state';

@ApiTags('States')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateStateUseCase)
    private readonly createStateUseCases: UseCaseProxy<UseCase<StateModel>>,
    @Inject(UsecasesProxyProvide.UpdateStateUseCase)
    private readonly updateStateUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteStateUseCase)
    private readonly deleteStateUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(StateResponseDto)
  @ApiOperation({ description: 'State Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: AdminCreateStateDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<StateResponseDto> {
    const stateModel = await this.createStateUseCases.getInstance().execute(createDto, user);
    return StateMapper.toDto(stateModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'State Update for Admin' })
  @Put('/:stateId')
  @HttpCode(200)
  public async update(
    @Param('stateId') stateId: string,
    @Body(ValidationPipe) updateDto: AdminUpdateStateDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateStateUseCases.getInstance().execute(stateId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'State Delete for Admin' })
  @Delete('/:stateId')
  @HttpCode(200)
  public async delete(@Param('stateId') stateId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteStateUseCases.getInstance().execute(stateId);
    return response;
  }
}
