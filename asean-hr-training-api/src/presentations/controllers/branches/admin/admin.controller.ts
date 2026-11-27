import { BranchModel, UserAccountModel } from '@domain/model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { AdminGuard } from '@infrastructure/common/guards';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { BranchMapper } from '@infrastructure/mapper/branch.mapper';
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
import { AdminCreateBranchDto, AdminUpdateBranchDto, BranchResponseDto } from '@presentations/dtos/branch';

@ApiTags('Branches')
@Controller()
@ApiBearerAuth(TOKEN_NAME)
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    @Inject(UsecasesProxyProvide.CreateBranchUseCase)
    private readonly createBranchUseCases: UseCaseProxy<UseCase<BranchModel>>,
    @Inject(UsecasesProxyProvide.UpdateBranchUseCase)
    private readonly updateBranchUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.DeleteBranchUseCase)
    private readonly deleteBranchUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
  ) {}

  @ApiGlobalResponse(BranchResponseDto)
  @ApiOperation({ description: 'Branch Create for Admin' })
  @Post('')
  @HttpCode(201)
  public async create(
    @Body(ValidationPipe) createDto: AdminCreateBranchDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<BranchResponseDto> {
    const branchModel = await this.createBranchUseCases.getInstance().execute(createDto, user);
    return BranchMapper.toDto(branchModel);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Branch Update for Admin' })
  @Put('/:branchId')
  @HttpCode(200)
  public async update(
    @Param('branchId') branchId: string,
    @Body(ValidationPipe) updateDto: AdminUpdateBranchDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const response = await this.updateBranchUseCases.getInstance().execute(branchId, updateDto, user);
    return response;
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Branch Delete for Admin' })
  @Delete('/:branchId')
  @HttpCode(200)
  public async delete(@Param('branchId') branchId: string): Promise<SuccessResponseDto> {
    const response = await this.deleteBranchUseCases.getInstance().execute(branchId);
    return response;
  }
}
