import { ApiGlobalResponse, SkipAuth } from '@infrastructure/common/decorators';
import { Controller, Get, HttpCode, Inject } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UseCase } from '@domain/usecase/usecase.interface';

@ApiTags('Hash Tags')
@SkipAuth()
@Controller()
export class PublicController {
  constructor(
    @Inject(UsecasesProxyProvide.GetTop10HashTagUseCases)
    public readonly getTop10HashTagUseCases: UseCaseProxy<UseCase<string[]>>,
  ) {}

  @ApiGlobalResponse(Array<string>)
  @ApiOperation({ description: 'Get top 10 hash tags with most used numbers' })
  @Get('top-10-most-used')
  @HttpCode(200)
  public async getJobsList(): Promise<string[]> {
    const hashTags = await this.getTop10HashTagUseCases.getInstance().execute();
    return hashTags;
  }
}
