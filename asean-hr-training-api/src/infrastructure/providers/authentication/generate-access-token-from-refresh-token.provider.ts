import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { EnvironmentConfigService } from '@infrastructure/config/environment-config/environment-config.service';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { GenerateAccessTokenFromRefreshTokenUseCase } from 'src/usecases/authentication/generate-access-token-from-refresh-token.usecase';
export const GenerateAccessTokenFromRefreshTokenProvider = {
  inject: [UnitOfWork, EnvironmentConfigService, JwtTokenService],
  provide: UsecasesProxyProvide.GenerateAccessTokenFromRefreshTokenUseCase,
  useFactory: (unitOfWork: UnitOfWork, config: EnvironmentConfigService, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new GenerateAccessTokenFromRefreshTokenUseCase(unitOfWork, config, jwtTokenService)),
};
