import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { Verify2FAQrCodeUseCase } from 'src/usecases/2fa';

export const Verify2FAQrCodeProvider = {
  inject: [JwtTokenService],
  provide: UsecasesProxyProvide.Verify2FAQrCode,
  useFactory: (jwtTokenService: JwtTokenService) => new UseCaseProxy(new Verify2FAQrCodeUseCase(jwtTokenService)),
};
