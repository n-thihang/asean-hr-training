import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { VerifyRecoveryTokenUseCases } from 'src/usecases/authentication/verify-recovery-token.usecase';

export const VerifyRecoveryTokenProvider = {
  inject: [UnitOfWork, JwtTokenService],
  provide: UsecasesProxyProvide.VerifyRecoveryTokenUseCase,
  useFactory: (unitOfWork: UnitOfWork, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new VerifyRecoveryTokenUseCases(unitOfWork, jwtTokenService)),
};
